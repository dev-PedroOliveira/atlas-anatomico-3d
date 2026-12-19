import json
import os
import re
import traceback
import bpy

PROJECT_DIR = os.environ.get(
    "PROJECT_DIR",
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
)
ORGANS_RAW_GLB = os.path.join(PROJECT_DIR, "public", "models", "organs_raw.glb")
STATUS_JSON = os.path.join(PROJECT_DIR, "scripts", "export_organs_status.json")

LABEL_SUFFIX_RE = re.compile(r"\.(j|t|g|i|s|e)(\.\d+)?$", re.IGNORECASE)
LARYNGEAL_CARTILAGES = {
    "Thyroid cartilage",
    "Cricoid cartilage",
    "Arytenoid cartilage.l",
    "Arytenoid cartilage.r",
    "Corniculate cartilage.l",
    "Corniculate cartilage.r",
}


def enable_lc_tree(lc, target_names):
    if lc is None or getattr(lc, "collection", None) is None:
        return False
    matched_child = False
    for child in lc.children:
        if enable_lc_tree(child, target_names):
            matched_child = True
    is_target = lc.collection.name in target_names
    if is_target or matched_child:
        if lc.exclude:
            lc.exclude = False
        lc.hide_viewport = False
        lc.collection.hide_viewport = False
        lc.collection.hide_select = False
        return True
    return False


def find_collection(prefix, keyword):
    for col in bpy.data.collections:
        if col is None:
            continue
        name_low = col.name.lower()
        if col.name.startswith(prefix) or keyword.lower() in name_low:
            return col
    return None


def show_popup(message, title="Atlas Anatomico 3D", icon="INFO"):
    if getattr(bpy.app, "background", False):
        return

    def draw(self, _context):
        for line in message.split("\n"):
            self.layout.label(text=line)

    try:
        bpy.context.window_manager.popup_menu(draw, title=title, icon=icon)
    except Exception:
        pass


def main():
    os.makedirs(os.path.dirname(ORGANS_RAW_GLB), exist_ok=True)
    os.makedirs(os.path.dirname(STATUS_JSON), exist_ok=True)
    status = {"ok": False, "script": "export_organs.py"}

    try:
        if bpy.context.active_object and bpy.context.active_object.mode != "OBJECT":
            try:
                bpy.ops.object.mode_set(mode="OBJECT")
            except Exception:
                pass

        visceral_col = find_collection("8:", "visceral systems")
        lymphoid_col = find_collection("6:", "lymphoid organs")

        status["found_collections"] = {
            "visceral": visceral_col.name if visceral_col else None,
            "lymphoid": lymphoid_col.name if lymphoid_col else None,
        }

        root_cols = [c for c in (visceral_col, lymphoid_col) if c is not None]
        if not root_cols:
            raise RuntimeError(
                "Colecoes '8: Visceral systems' e '6: Lymphoid organs' nao encontradas."
            )

        target_names = set()
        for root_col in root_cols:
            target_names.add(root_col.name)
            for sub in root_col.children_recursive:
                if sub is not None:
                    target_names.add(sub.name)

        oesoph_col = bpy.data.collections.get("Oesophagus")
        if oesoph_col is not None:
            target_names.add(oesoph_col.name)

        extra_laryngeal_objs = []
        for cart_name in sorted(LARYNGEAL_CARTILAGES):
            cart_obj = bpy.data.objects.get(cart_name)
            if cart_obj is not None:
                extra_laryngeal_objs.append(cart_obj)
                for c in getattr(cart_obj, "users_collection", []):
                    if c is not None:
                        target_names.add(c.name)

        view_layer = bpy.context.view_layer
        enable_lc_tree(view_layer.layer_collection, target_names)
        view_layer.update()

        # Converter Oesophagus (CURVE com bevel_object + Solidify) para MESH em memoria
        oesoph_obj = bpy.data.objects.get("Oesophagus")
        if oesoph_obj is not None and oesoph_obj.type == "CURVE":
            prof = getattr(oesoph_obj.data, "bevel_object", None)
            if prof is not None:
                prof.hide_viewport = False
                prof.hide_set(False)
                if prof.parent == oesoph_obj:
                    prof_mw = prof.matrix_world.copy()
                    prof.parent = None
                    prof.matrix_world = prof_mw
            view_layer.update()

            depsgraph = bpy.context.evaluated_depsgraph_get()
            eval_obj = oesoph_obj.evaluated_get(depsgraph)
            test_mesh = eval_obj.to_mesh()
            has_polys = test_mesh is not None and len(test_mesh.polygons) > 0
            eval_obj.to_mesh_clear()

            if not has_polys:
                oesoph_obj.data.bevel_mode = "ROUND"
                if getattr(oesoph_obj.data, "bevel_depth", 0) <= 0:
                    oesoph_obj.data.bevel_depth = 0.008
                oesoph_obj.data.bevel_object = None
                view_layer.update()

            for o in list(bpy.context.selected_objects):
                if o is not None:
                    o.select_set(False)
            oesoph_obj.hide_viewport = False
            oesoph_obj.hide_select = False
            oesoph_obj.hide_set(False)
            oesoph_obj.select_set(True)
            view_layer.objects.active = oesoph_obj
            bpy.ops.object.convert(target="MESH")
            view_layer.update()
            print(
                f"OESOPHAGUS_CONVERTED: type={oesoph_obj.type} polys={len(oesoph_obj.data.polygons)}"
            )

        for o in list(bpy.context.selected_objects):
            if o is not None:
                o.select_set(False)

        selected_count = 0
        first_mesh = None
        seen_names = set()
        exported_items = []
        subcollection_counts = {}
        disable_subsurf = os.environ.get("DISABLE_SUBSURF") == "1"

        candidate_sources = [
            ("visceral", list(visceral_col.all_objects) if visceral_col else []),
            ("lymphoid", list(lymphoid_col.all_objects) if lymphoid_col else []),
            ("larynx_cartilage", extra_laryngeal_objs),
        ]

        for source_tag, candidates in candidate_sources:
            for obj in candidates:
                if obj is None:
                    continue
                obj_type = getattr(obj, "type", None)
                if obj_type == "CURVE":
                    curve_data = getattr(obj, "data", None)
                    has_3d_geo = bool(
                        curve_data
                        and (
                            getattr(curve_data, "bevel_depth", 0) > 0
                            or getattr(curve_data, "bevel_object", None) is not None
                            or getattr(curve_data, "extrude", 0) > 0
                        )
                    )
                    if not has_3d_geo:
                        continue
                elif obj_type != "MESH":
                    continue

                obj_name = getattr(obj, "name", "") or ""
                if not obj_name or obj_name in seen_names or LABEL_SUFFIX_RE.search(obj_name):
                    continue

                cols = [c.name for c in getattr(obj, "users_collection", []) if c is not None]
                cols_low = [c.lower() for c in cols]
                if source_tag != "larynx_cartilage" and any(
                    "label" in c or "line" in c for c in cols_low
                ):
                    continue

                if disable_subsurf:
                    for mod in getattr(obj, "modifiers", []):
                        if mod.type == "SUBSURF":
                            mod.show_viewport = False

                seen_names.add(obj_name)

                try:
                    obj.hide_viewport = False
                    obj.hide_select = False
                    obj.hide_set(False)
                    obj.select_set(True)
                    if obj.select_get():
                        selected_count += 1
                        if first_mesh is None:
                            first_mesh = obj
                        mats = [
                            m.name
                            for m in getattr(obj.data, "materials", [])
                            if m is not None
                        ]
                        exported_items.append(
                            {
                                "name": obj_name,
                                "source": source_tag,
                                "collections": cols,
                                "materials": mats,
                            }
                        )
                        for c in cols:
                            subcollection_counts[c] = subcollection_counts.get(c, 0) + 1
                except Exception:
                    continue

        if first_mesh is not None:
            view_layer.objects.active = first_mesh

        if selected_count == 0:
            raise RuntimeError("Nenhuma malha de orgao foi selecionada para exportacao.")

        bpy.ops.export_scene.gltf(
            filepath=ORGANS_RAW_GLB,
            export_format="GLB",
            use_selection=True,
            export_apply=True,
        )

        status["ok"] = True
        status["organs_meshes_selected"] = selected_count
        status["organs_raw_glb_bytes"] = (
            os.path.getsize(ORGANS_RAW_GLB) if os.path.exists(ORGANS_RAW_GLB) else 0
        )
        status["subcollection_counts"] = dict(sorted(subcollection_counts.items()))
        status["items"] = exported_items

        with open(STATUS_JSON, "w", encoding="utf-8") as f:
            json.dump(status, f, indent=2, ensure_ascii=False)

        show_popup(
            f"Concluido com sucesso!\n"
            f"Orgaos exportados: {selected_count} estruturas.\n"
            f"Pode avisar 'pronto' no chat!"
        )

    except Exception as exc:
        status["error"] = str(exc)
        status["traceback"] = traceback.format_exc()
        with open(STATUS_JSON, "w", encoding="utf-8") as f:
            json.dump(status, f, indent=2, ensure_ascii=False)
        show_popup(f"Erro: {exc}", icon="ERROR")
        raise


if __name__ == "__main__":
    main()
