# Design System

## Status

Draft. Values were extracted from the exported Figma Foundation frame and should be manually verified against the source design before implementation.

## Purpose

This document defines the visual tokens for Dulces Pétalos and maps them to a Tailwind-friendly structure. The implementation should keep semantic names in the application while preserving the numeric scale from the design source.

## Design principles

- Use semantic color tokens in components instead of raw palette values.
- Prefer the spacing and radius scales defined here over arbitrary values.
- Keep typography roles explicit so headings and body content remain consistent.
- Treat the Figma Foundation page as the source of truth when a value conflicts with this draft.

## Color tokens

The palette uses six solid steps from `100` to `600`, plus `10` and `50` alpha variants. Alpha values use the base color with hexadecimal alpha suffixes: `1A` for 10% and `80` for 50% opacity.

### Primary

| Token         | Hex         | Tailwind role         |
| ------------- | ----------- | --------------------- |
| `primary-100` | `#ffd1dc`   | `bg-primary-100`      |
| `primary-200` | `#ff92ac`   | `bg-primary-200`      |
| `primary-300` | `#ff547d`   | `bg-primary-300`      |
| `primary-400` | `#ff154d`   | `bg-primary-400`      |
| `primary-500` | `#d50033`   | `bg-primary-500`      |
| `primary-600` | `#970024`   | `bg-primary-600`      |
| `primary-10`  | `#FFD1DC1A` | `bg-primary-alpha-10` |
| `primary-50`  | `#FFD1DC80` | `bg-primary-alpha-50` |

### Secondary

| Token           | Hex         | Tailwind role           |
| --------------- | ----------- | ----------------------- |
| `secondary-100` | `#f8b3cd`   | `bg-secondary-100`      |
| `secondary-200` | `#f37eaa`   | `bg-secondary-200`      |
| `secondary-300` | `#ee4a88`   | `bg-secondary-300`      |
| `secondary-400` | `#e91665`   | `bg-secondary-400`      |
| `secondary-500` | `#b5114f`   | `bg-secondary-500`      |
| `secondary-600` | `#800c38`   | `bg-secondary-600`      |
| `secondary-10`  | `#F8B3CD1A` | `bg-secondary-alpha-10` |
| `secondary-50`  | `#F8B3CD80` | `bg-secondary-alpha-50` |

### Accent

| Token        | Hex         | Tailwind role        |
| ------------ | ----------- | -------------------- |
| `accent-100` | `#f3d1df`   | `bg-accent-100`      |
| `accent-200` | `#e8a3bf`   | `bg-accent-200`      |
| `accent-300` | `#dc729d`   | `bg-accent-300`      |
| `accent-400` | `#cf407a`   | `bg-accent-400`      |
| `accent-500` | `#a82a5d`   | `bg-accent-500`      |
| `accent-600` | `#771e42`   | `bg-accent-600`      |
| `accent-10`  | `#E8A3BF1A` | `bg-accent-alpha-10` |
| `accent-50`  | `#E8A3BF80` | `bg-accent-alpha-50` |

### Neutral

| Token          | Hex         | Tailwind role         |
| -------------- | ----------- | --------------------- |
| `neutral-100`  | `#ffffff`   | `bg-neutral-100`      |
| `neutral-200`  | `#f9f9f9`   | `bg-neutral-200`      |
| `neutral-300`  | `#d2d2d2`   | `bg-neutral-300`      |
| `neutral-400`  | `#bbbbbb`   | `bg-neutral-400`      |
| `neutral-500`  | `#a4a4a4`   | `bg-neutral-500`      |
| `neutral-600`  | `#8e8e8e`   | `bg-neutral-600`      |
| `neutral-700`  | `#777777`   | `bg-neutral-700`      |
| `neutral-800`  | `#606060`   | `bg-neutral-800`      |
| `neutral-900`  | `#4a4a4a`   | `bg-neutral-900`      |
| `neutral-1000` | `#333333`   | `bg-neutral-1000`     |
| `neutral-10`   | `#3333331A` | `bg-neutral-alpha-10` |
| `neutral-50`   | `#33333380` | `bg-neutral-alpha-50` |

### Feedback colors

| Semantic group | 100       | 200       | 300       | 400       | 500       | 600       | alpha-10    | alpha-50    |
| -------------- | --------- | --------- | --------- | --------- | --------- | --------- | ----------- | ----------- |
| `error`        | `#ffcdd1` | `#ff9aa2` | `#ff5a67` | `#ff1a2c` | `#d90011` | `#99000c` | `#FF9AA21A` | `#FF9AA280` |
| `warning`      | `#ffb7b2` | `#ff8178` | `#ff4a3e` | `#ff1403` | `#c80d00` | `#8e0900` | `#FFB7B21A` | `#FFB7B280` |
| `success`      | `#daf2e7` | `#b5e5cf` | `#86d4b0` | `#56c491` | `#39a171` | `#287250` | `#B5E5CF1A` | `#B5E5CF80` |

## Typography

### Font families

| Role                 | Family    | Usage                                          |
| -------------------- | --------- | ---------------------------------------------- |
| Display and headings | `Nunito`  | Headings and prominent product names.          |
| Body                 | `DM Sans` | Body text, labels, descriptions, and controls. |

### Type scale

The following values are visible in the Foundation typography samples.

| Token       | Family  | Weight  | Size   | Line height | Letter spacing |
| ----------- | ------- | ------- | ------ | ----------- | -------------- |
| `heading-1` | Nunito  | Bold    | `48px` | `72px`      | `0px`          |
| `heading-2` | Nunito  | Bold    | `40px` | `60px`      | `0px`          |
| `heading-3` | Nunito  | Bold    | `34px` | `51px`      | `0px`          |
| `heading-4` | Nunito  | Bold    | `28px` | `42px`      | `0px`          |
| `heading-5` | Nunito  | Bold    | `24px` | `36px`      | `0px`          |
| `heading-6` | Nunito  | Bold    | `20px` | `30px`      | `0px`          |
| `body-1`    | DM Sans | Regular | `16px` | `24px`      | `0px`          |
| `body-2`    | DM Sans | Regular | `14px` | `21px`      | `0px`          |
| `body-3`    | DM Sans | Regular | `12px` | `18px`      | `0px`          |
| `body-4`    | DM Sans | Regular | `10px` | `15px`      | `0px`          |

## Spacing

| Token | Value  | Tailwind mapping |
| ----- | ------ | ---------------- |
| `3xs` | `4px`  | `spacing-3xs`    |
| `2xs` | `8px`  | `spacing-2xs`    |
| `xs`  | `16px` | `spacing-xs`     |
| `s`   | `24px` | `spacing-s`      |
| `m`   | `32px` | `spacing-m`      |
| `l`   | `40px` | `spacing-l`      |
| `xl`  | `48px` | `spacing-xl`     |
| `2xl` | `64px` | `spacing-2xl`    |
| `3xl` | `80px` | `spacing-3xl`    |
| `4xl` | `96px` | `spacing-4xl`    |

## Border radius

| Token  | Value   | Tailwind mapping |
| ------ | ------- | ---------------- |
| `none` | `0px`   | `rounded-none`   |
| `2xs`  | `8px`   | `rounded-2xs`    |
| `xs`   | `12px`  | `rounded-xs`     |
| `s`    | `24px`  | `rounded-s`      |
| `m`    | `32px`  | `rounded-m`      |
| `l`    | `48px`  | `rounded-l`      |
| `xl`   | `64px`  | `rounded-xl`     |
| `2xl`  | `96px`  | `rounded-2xl`    |
| `3xl`  | `120px` | `rounded-3xl`    |
| `full` | `999px` | `rounded-full`   |

## Stroke widths

| Token | Value  | Tailwind mapping |
| ----- | ------ | ---------------- |
| `s`   | `0px`  | `border-0`       |
| `m`   | `1px`  | `border`         |
| `l`   | `2px`  | `border-2`       |
| `xl`  | `3px`  | `border-[3px]`   |
| `2xl` | `4px`  | `border-4`       |
| `3xl` | `5px`  | `border-[5px]`   |
| `4xl` | `6px`  | `border-[6px]`   |
| `5xl` | `8px`  | `border-8`       |
| `6xl` | `10px` | `border-[10px]`  |
| `7xl` | `12px` | `border-[12px]`  |

## Effects

The Foundation frame contains ten effect samples named `E0` through `E9`. The exported image shows the visual samples but does not expose their exact CSS shadow or blur parameters.

| Token | Status                                           | Tailwind mapping |
| ----- | ------------------------------------------------ | ---------------- |
| `E0`  | box-shadow: 0px 0px 0px 0px #1B1C1D00            | `shadow-e0`      |
| `E1`  | box-shadow: 0px 2px 4px 0px #1B1C1D0A            | `shadow-e1`      |
| `E2`  | box-shadow: 0px 16px 32px -12px #585C5F1A        | `shadow-e2`      |
| `E3`  | box-shadow: 0px 16px 40px -8px #585C5F29         | `shadow-e3`      |
| `E4`  | box-shadow: 0px 16px 40px 0px #585C5F29          | `shadow-e4`      |
| `E5`  | box-shadow: 0px 2px 4px 0px #1B1C1D0A inset      | `shadow-e5`      |
| `E6`  | box-shadow: 0px 16px 32px -12px #585C5F1A inset  | `shadow-e6`      |
| `E7`  | box-shadow: 0px 25px 36.5px -7px #585C5F29 inset | `shadow-e7`      |
| `E8`  | box-shadow: 0px 32px 33.2px -7px #585C5F29 inset | `shadow-e8`      |
| `E9`  | box-shadow: 0px 4px 20px -5px #0092FF1F          | `shadow-e9`      |

## Tailwind implementation proposal

The tokens should be added to the Tailwind theme using semantic names. A future implementation can expose them through `@theme` or the project’s Tailwind configuration, depending on the final Tailwind version and configuration style.

```css
@theme {
  --color-primary-100: #ffd1dc;
  --color-primary-200: #ff92ac;
  --color-primary-300: #ff547d;
  --color-primary-400: #ff154d;
  --color-primary-500: #d50033;
  --color-primary-600: #970024;
  --color-primary-alpha-10: #ffd1dc1a;
  --color-primary-alpha-50: #ffd1dc80;

  --color-secondary-100: #f8b3cd;
  --color-secondary-200: #f37eaa;
  --color-secondary-300: #ee4a88;
  --color-secondary-400: #e91665;
  --color-secondary-500: #b5114f;
  --color-secondary-600: #800c38;
  --color-secondary-alpha-10: #f8b3cd1a;
  --color-secondary-alpha-50: #f8b3cd80;

  --color-accent-100: #f3d1df;
  --color-accent-200: #e8a3bf;
  --color-accent-300: #dc729d;
  --color-accent-400: #cf407a;
  --color-accent-500: #a82a5d;
  --color-accent-600: #771e42;
  --color-accent-alpha-10: #e8a3bf1a;
  --color-accent-alpha-50: #e8a3bf80;

  --color-neutral-100: #ffffff;
  --color-neutral-200: #f9f9f9;
  --color-neutral-300: #d2d2d2;
  --color-neutral-400: #bbbbbb;
  --color-neutral-500: #a4a4a4;
  --color-neutral-600: #8e8e8e;
  --color-neutral-700: #777777;
  --color-neutral-800: #606060;
  --color-neutral-900: #4a4a4a;
  --color-neutral-1000: #333333;
  --color-neutral-alpha-10: #3333331a;
  --color-neutral-alpha-50: #33333380;

  --color-error-100: #ffcdd1;
  --color-error-200: #ff9aa2;
  --color-error-300: #ff5a67;
  --color-error-400: #ff1a2c;
  --color-error-500: #d90011;
  --color-error-600: #99000c;
  --color-error-alpha-10: #ff9aa21a;
  --color-error-alpha-50: #ff9aa280;

  --color-warning-100: #ffb7b2;
  --color-warning-200: #ff8178;
  --color-warning-300: #ff4a3e;
  --color-warning-400: #ff1403;
  --color-warning-500: #c80d00;
  --color-warning-600: #8e0900;
  --color-warning-alpha-10: #ffb7b21a;
  --color-warning-alpha-50: #ffb7b280;

  --color-success-100: #daf2e7;
  --color-success-200: #b5e5cf;
  --color-success-300: #86d4b0;
  --color-success-400: #56c491;
  --color-success-500: #39a171;
  --color-success-600: #287250;
  --color-success-alpha-10: #b5e5cf1a;
  --color-success-alpha-50: #b5e5cf80;

  --font-display: "Nunito", sans-serif;
  --font-body: "DM Sans", sans-serif;

  --text-heading-1: 48px;
  --text-heading-1--line-height: 72px;
  --text-body-1: 16px;
  --text-body-1--line-height: 24px;

  --spacing-3xs: 4px;
  --spacing-2xs: 8px;
  --spacing-xs: 16px;
  --spacing-s: 24px;
  --spacing-m: 32px;
  --spacing-l: 40px;
  --spacing-xl: 48px;
  --spacing-2xl: 64px;
  --spacing-3xl: 80px;
  --spacing-4xl: 96px;

  --radius-2xs: 8px;
  --radius-xs: 12px;
  /* Is not radius-s to avoid the exact class of tailwind */
  --radius-small: 24px;
  --radius-m: 32px;
  --radius-l: 48px;
  --radius-xl: 64px;
  --radius-2xl: 96px;
  --radius-3xl: 120px;
}
```

## Verification checklist

- [ ] Confirm all color hex values against Figma.
- [ ] Confirm the meaning of the `10` and `50` color steps.
- [ ] Confirm exact font weights and font file availability.
- [ ] Confirm effect values `E0` through `E9`.
- [ ] Confirm whether the radius and stroke labels should become semantic names or remain numeric aliases.
- [ ] Confirm whether Tailwind tokens should be emitted through `@theme` or `tailwind.config`.
