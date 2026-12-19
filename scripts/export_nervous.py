import json
import os
import re
import traceback
import bpy

PROJECT_DIR = os.environ.get(
    "PROJECT_DIR",
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
)
NERVOUS_RAW_GLB = os.path.join(PROJECT_DIR, "public", "models", "nervous_raw.glb")
STATUS_JSON = os.path.join(PROJECT_DIR, "scripts", "export_nervous_status.json")

LABEL_SUFFIX_RE = re.compile(r"\.(j|t|g|i|s|e)(\.\d+)?$", re.IGNORECASE)


def enable_lc_tree(lc, target_names):
    if lc is None or getattr(lc, "collection", None) is None:
        return
    if lc.collection.name in target_names:
        if lc.exclude:
            lc.exclude = False
        lc.hide_viewport = False
        lc.collection.hide_viewport = False
        lc.collection.hide_select = False
    for child in lc.children:
        enable_lc_tree(child, target_names)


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
    os.makedirs(os.path.dirname(NERVOUS_RAW_GLB), exist_ok=True)
    os.makedirs(os.path.dirname(STATUS_JSON), exist_ok=True)
    status = {"ok": False, "script": "export_nervous.py"}

    try:
        if bpy.context.active_object and bpy.context.active_object.mode != "OBJECT":
            try:
                bpy.ops.object.mode_set(mode="OBJECT")
            except Exception:
                pass

        nervous_col = None
        for col in bpy.data.collections:
            if col is not None and (
                col.name.startswith("7:") or "nervous system" in col.name.lower()
            ):
                nervous_col = col
                break

        if nervous_col is None:
            raise RuntimeError("Colecao '7: Nervous system & Sense organs' nao encontrada.")

        status["found_collection"] = nervous_col.name

        target_names = {nervous_col.name}
        for sub in nervous_col.children_recursive:
            if sub is not None:
                target_names.add(sub.name)

        view_layer = bpy.context.view_layer
        enable_lc_tree(view_layer.layer_collection, target_names)
        view_layer.update()

        for o in list(bpy.context.selected_objects):
            if o is not None:
                o.select_set(False)

        selected_objs = []
        selected_count = 0
        mesh_count = 0
        curve_count = 0
        first_obj = None
        seen_names = set()
        exported_items = []
        subcollection_counts = {}

        for obj in list(nervous_col.all_objects):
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
            if any("label" in c or "line" in c for c in cols_low):
                continue

            seen_names.add(obj_name)

            try:
                obj.hide_viewport = False
                obj.hide_select = False
                obj.hide_set(False)
                obj.select_set(True)
                if obj.select_get():
                    selected_objs.append(obj)
                    selected_count += 1
                    if obj_type == "MESH":
                        mesh_count += 1
                    else:
                        curve_count += 1
                    if first_obj is None:
                        first_obj = obj
                    mats = [
                        m.name
                        for m in getattr(obj.data, "materials", [])
                        if m is not None
                    ]
                    exported_items.append(
                        {
                            "name": obj_name,
                            "type": obj_type,
                            "collections": cols,
                            "materials": mats,
                        }
                    )
                    for c in cols:
                        subcollection_counts[c] = subcollection_counts.get(c, 0) + 1
            except Exception:
                continue

        if first_obj is not None:
            view_layer.objects.active = first_obj

        if selected_count == 0:
            raise RuntimeError("Nenhuma estrutura do sistema nervoso foi selecionada.")

        # Converte curvas com modificador MIRROR (ex.: Cauda equina) para MESH em memória
        # para garantir que o bevel + espelhamento sejam aplicados integralmente no glTF.
        converted_mirror_curves = []
        curve_mirror_targets = [
            o
            for o in selected_objs
            if o.type == "CURVE" and any(m.type == "MIRROR" and m.show_viewport for m in o.modifiers)
        ]
        if curve_mirror_targets:
            for o in list(bpy.context.selected_objects):
                o.select_set(False)
            for target_curve in curve_mirror_targets:
                target_curve.select_set(True)
                view_layer.objects.active = target_curve
                bpy.ops.object.convert(target="MESH")
                target_curve.select_set(False)
                converted_mirror_curves.append(target_curve.name)
            for o in selected_objs:
                o.select_set(True)
            if first_obj is not None:
                view_layer.objects.active = first_obj

        # Opcional via env: DISABLE_SUBSURF=1 desabilita apenas SUBSURF mantendo MIRROR/SOLIDIFY
        disabled_subsurf = []
        if os.environ.get("DISABLE_SUBSURF") == "1":
            for o in selected_objs:
                for mod in o.modifiers:
                    if mod.type == "SUBSURF" and mod.show_viewport:
                        mod.show_viewport = False
                        disabled_subsurf.append((o, mod))

        try:
            bpy.ops.export_scene.gltf(
                filepath=NERVOUS_RAW_GLB,
                export_format="GLB",
                use_selection=True,
                export_apply=True,
            )
        finally:
            for _o, mod in disabled_subsurf:
                mod.show_viewport = True

        status["ok"] = True
        status["converted_mirror_curves"] = converted_mirror_curves
        status["disabled_subsurf_count"] = len(disabled_subsurf)
        status["nervous_objects_selected"] = selected_count
        status["mesh_count"] = mesh_count
        status["curve_count"] = curve_count
        status["nervous_raw_glb_bytes"] = (
            os.path.getsize(NERVOUS_RAW_GLB) if os.path.exists(NERVOUS_RAW_GLB) else 0
        )
        status["subcollection_counts"] = dict(sorted(subcollection_counts.items()))
        status["items"] = exported_items

        with open(STATUS_JSON, "w", encoding="utf-8") as f:
            json.dump(status, f, indent=2, ensure_ascii=False)

        show_popup(
            f"Concluido com sucesso!\n"
            f"Sistema Nervoso exportado: {selected_count} estruturas ({mesh_count} malhas + {curve_count} nervos/curvas).\n"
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
