# Legacy reference and migration contract

Captured 2026-12-27 against commit `b147ed1`. This is the before-state for both libraries. The [support matrix](../README.md#1-define-support-and-capture-current-behavior) applies to the planned release.

## Visual and interaction reference

| Bar | Line | Area |
| --- | --- | --- |
| ![Four bars](Bar.png) | ![Cardinal line with four points](Line.png) | ![Filled area with four points](Area.png) |
| Circle | Arc | Composed |
| ![Four circles](Circle.png) | ![Four pie slices](Arc.png) | ![Bars with a second series overlaid](Composed.png) |

[The fixture](capture.cjs) uses a 480 × 300 SVG, categories A–D, values 30, 90, 50, 70 and a second line of 60, 40, 80, 45. Compare the axes, proportional heights, point centers, slice boundaries, fill style and layer order. Rough.js 3 strokes vary between renders. Keep these images as visual references and write future captures to a separate directory.

On macOS, Node 22.14.0 and headless Chrome 159.0.8154.113, synthetic `mouseover` and `mousemove` events at (100, 140) on the first responsive invisible SVG target produced the following body portal text. After `mouseout`, the portal SVG was absent in all six cases.

| Example | Observed tooltip |
| --- | --- |
| Bar and composed (bar target) | `value: 30` |
| Line, area and circle | `A value: 30` |
| Arc | `value 30: 12.5%` |

This checks handler wiring. It bypasses physical hit testing. Click, touch, keyboard, resize, other browsers and the modern runtime matrix remain unverified. The isolated build used the npm libraries directly, so it does not establish whether the old Storybook toolchain still runs.

### Repeat the capture

From this directory with Chrome installed, run the following in a shell. Keep these legacy dependencies outside the workspace.

```sh
fixture=$(mktemp -d)
cp capture.cjs "$fixture/"
cd "$fixture"
npm init -y
npm install --ignore-scripts --legacy-peer-deps --no-audit --no-fund \
  rough-charts@0.5.0 react-roughjs@0.1.3-alpha.0 roughjs@3.1.0 \
  react@16.14.0 react-dom@16.14.0 esbuild@0.25.12 playwright-core@1.51.1 \
  d3-scale@3.3.0 d3-shape@1.3.7 d3-array@2.12.1 shallowequal@1.1.0
node capture.cjs
```

## Published API inventory

Inspected npm's latest [rough-charts tarball](https://registry.npmjs.org/rough-charts/-/rough-charts-0.5.0.tgz) and [react-roughjs tarball](https://registry.npmjs.org/react-roughjs/-/react-roughjs-0.1.3-alpha.0.tgz). Both `dist/index.d.ts` files match the corresponding source barrels after normalizing semicolons and line endings. The embedded CommonJS source map files under `../src/` also matched under that comparison. The tables list the runtime keys observed via `require`. Neither root has a default export.

### rough-charts 0.5.0

Each named value below exports a matching `NameProps` type **except ChartProvider**. Its props interface exists internally. Axes, Y0 and series accept optional `data` and `options` overrides. Series require `dataKey` and accept a render child called with the original row, shape props and zero-based index.

| Value | Props and observed defaults |
| --- | --- |
| ChartProvider | Children, data [], options {}, width and height measured from parent when omitted, viewBox, margin (top/right/bottom/left 10/10/50/50), xScale (band), yScale (linear) |
| XAxis, YAxis | dataKey required on X and optional on Y, tickSize 10, tickCount 10, fontSize 16, format(tick), startFromY on X or startFromX on Y |
| Y0 | Horizontal zero line, strokeDasharray "30", bowing 0.2 |
| BarSeries | String key, Rectangle child, black fill fallback, 10% inset per side |
| CircleSeries | Row key, Circle child, diameter 10 |
| LineSeries | Row key, curve defaults to cardinal tension 0.5, CircleSeries markers |
| AreaSeries | Row key, same curve, padding 6, Circle child with diameter 12 |
| ArcSeries | String key, Arc child, cx/cy at content center, innerRadiusPercent 0, outerRadiusPercent 1, padAngle and startAngle 0, endAngle 2π |
| Arc | Path props except d, innerRadius, outerRadius and startAngle default to 0, optional endAngle, padAngle, cx and cy |
| Circle, Rectangle | Direct drawing package re-exports, including CircleProps and RectangleProps |
| Tooltip | options, height 40, fontSize 16, width initially 120 then text width + 30 unless supplied, children(activeItem) |

### react-roughjs 0.1.3-alpha.0

Every value below exports its matching `NameProps` type. The additional type-only export `RoughOptions` extends Rough.js options with a fillStyle union. All shapes accept options, transform, opacity, cursor, strokeDasharray and the handlers below.

| Value | Props and defaults |
| --- | --- |
| RoughProvider | SVG group attributes, children and optional config with options |
| Context | Initial value null, provider value contains rough and nullable root |
| Circle | x, y, diameter all 0 |
| Rectangle, Ellipse | x, y, width, height all 0 |
| Arc | Same four zero defaults plus start 0, stop π/2 and closed false |
| Line | x1, y1, x2, y2 all 0 |
| Curve | points [[0, 0]] |
| LinearPath | points [] |
| Polygon | vertices [] |
| Path | d defaults to the empty string |

**Event contract.** Shapes attach native DOM listeners for onClick, onMouseOver, onMouseMove and onMouseOut. Legacy declarations describe React mouse events on a group, although the runtime passes a native MouseEvent and the hit target can be a different SVG element. Series compose tooltip handlers before custom child handlers. Hover stores page coordinates, name, value and the row as activeItem. Move updates coordinates and row. Leave clears showToolTip. Tooltip children receive the row alone.

## Compatibility decisions for 1.0.0 of both packages

Keep the two npm names, named values and types, provider nesting, render children, defaults and mouse behavior. Keep ESM and CommonJS. Publish the drawing library first. Treat the following changes as breaking and document them before promoting either package.

| Existing use | Migration |
| --- | --- |
| Charts require React and React DOM ^16.10.2, drawings ^16.10.1 | Upgrade both to matching 19.x versions and use the automatic JSX transform. Stay on the old pair for React 16. React 17 and 18 are outside both peer policies. |
| Drawing consumers supply Rough.js ^3.1.0 | Move to the compatible stable Rough.js version selected in phase 2. Publish its peer range or make it a direct dependency before release. |
| Older Node, TypeScript or browser environments | Upgrade to the [target matrix](../README.md#1-define-support-and-capture-current-behavior) or retain the legacy packages. |
| Script tags using unpkg's dist/index.umd.js globals roughCharts or reactRoughjs | Retire UMD. Bundle named package imports in an ESM application, or keep the pinned legacy scripts. |
| Direct dist/index.js, index.m.js, index.modern.js or internal declaration paths | Use root import or require. Expose ChartProviderProps at the root and derive other component props with React.ComponentProps. Use LinearPath instead of the internal LinerPath spelling. Internal hooks have no supported equivalent. Use provider props and render children for customization. |
| Assigning function defaultProps or assuming synthetic event methods | Pass explicit props through wrappers. Type native handlers with MouseEvent and narrow the SVG target before use. |

Both manifests advertise UMD. Neither library declares an exports map. No consumer examples using these UMD globals or package subpath imports were found in this checkout. External usage is unknown. Recheck these decisions against packed artifacts in phase 5 and record any additional breaks before release.
