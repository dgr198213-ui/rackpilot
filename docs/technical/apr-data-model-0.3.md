# APR data model — schema 0.3.0

## Purpose

The APR project model captures a preliminary storage installation and preserves traceability between the declared manufacturer/model and the documentary references supplied by the project team. It is not a structural calculation model.

## Manufacturer identity

Each rack configuration stores:
- `manufacturerId`: identifier of a matching entry in the shared manufacturer catalogue; empty when the manufacturer is entered manually or not catalogued.
- `manufacturer`: display name as selected or manually entered.
- `manufacturerSourceUrl`: public manufacturer or product reference URL, editable by the user.
- `family` and `model`: exact family and product reference, entered by the user and not inferred from the catalogue.

A catalogue entry is an index record only. Its system tags do not establish that a specific product exists in the declared configuration or that engineering properties are available.

## Technical references

Each rack configuration contains a `technicalReferences` array. Every record has:
- `id`: local stable record identifier.
- `componentCode`: component or part code as declared in the source.
- `documentTitle`: exact title of the manual, drawing, data sheet or other source.
- `revision`: edition, revision or publication date.
- `location`: page, table, figure or clause locator.
- `url`: public URL or user-entered internal document path/reference.
- `status`: `pending`, `identified` or `verified`.

The `verified` status means only that a user has marked the record as reviewed in this workspace. It is not a digital signature, independent verification, confirmation of licensing rights, or validation that the value applies to the installed configuration.

## Migration

- Schema 0.1.0 migrates to 0.2.0 using the existing bay-row migration.
- Schema 0.2.0 then migrates to 0.3.0 by adding empty manufacturer catalogue linkage and an empty technical reference list.
- No manufacturer, model, component, capacity, source or technical property is inferred during migration.
- The previous project fields are retained. The app creates a best-effort recovery copy of invalid local JSON as before.

## Safety and scope

- No capacity table or normative content is imported from catalogue metadata.
- No structural parameter becomes calculation-ready merely because a reference record exists.
- A value intended for a future check must be linked to the exact manufacturer, product, configuration, source revision, page/table, unit, loading conditions and applicability limits.
- APR-0 continues to perform only basic geometric/data completeness checks. It does not check member resistance, stability, connections, base plates, anchors or slab.
