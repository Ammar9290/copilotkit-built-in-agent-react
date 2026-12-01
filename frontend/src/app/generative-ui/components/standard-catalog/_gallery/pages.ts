/**
 * The doc sidebar's Standard catalog tree (59 component sub-pages, in sidebar
 * order and groups), with each page's one-line description, slots, events and
 * in-page sub-component anchors, read from the rendered HTML on 2026-11-20.
 */

export interface CatalogPage {
  group: string;
  name: string;
  slug: string;
  description: string;
  slots: string[];
  events: string[];
  /** In-page anchors for structural parts (GridItem, TableRow, …). */
  sub: string[];
}

export const CATALOG_PAGES: CatalogPage[] = [
  {
    "group": "Layout",
    "name": "Box",
    "slug": "box",
    "description": "A flex container. It stacks its children in a column (direction \"row\" puts them in a row). Use it to group children with gap, padding, border, radius or background.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily."
    ],
    "sub": []
  },
  {
    "group": "Layout",
    "name": "Column",
    "slug": "column",
    "description": "A vertical flex container. Its default gap already separates sections, so do not add padding, background or a Spacer for space.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily."
    ],
    "sub": []
  },
  {
    "group": "Layout",
    "name": "Row",
    "slug": "row",
    "description": "A horizontal flex container. Label and value pair: justify \"spaceBetween\", a Caption left and a Text with fontWeight \"medium\" right. Buttons go in a Row at the bottom of a Card: one variant \"primary\", the others default or \"borderless\".",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily."
    ],
    "sub": []
  },
  {
    "group": "Layout",
    "name": "Grid",
    "slug": "grid",
    "description": "A CSS grid container. On a narrow screen, its columns collapse towards one column.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily."
    ],
    "sub": [
      "grid-item"
    ]
  },
  {
    "group": "Layout",
    "name": "Card",
    "slug": "card",
    "description": "A bordered panel, only for an interactive panel (controls, a form, a configurator); tables, charts and text need none. Give it a Title and a Caption. Separate groups with a Divider or the gap, never a nested Card or bordered Box. Variant \"section\": no box; \"outline\": always a box. In markdown mode, without controls it renders as \"section\" unless variant or border is set.",
    "slots": [
      "child: single",
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily."
    ],
    "sub": []
  },
  {
    "group": "Layout",
    "name": "Flow",
    "slug": "flow",
    "description": "A masonry-like grid that packs cells of different sizes. Put FlowItem children in it.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily."
    ],
    "sub": [
      "flow-item"
    ]
  },
  {
    "group": "Layout",
    "name": "Carousel",
    "slug": "carousel",
    "description": "A horizontally scrolling row that snaps to its CarouselItem or CarouselMediaItem children, with arrows. Bind activeIndex to read or set the slide in view.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily."
    ],
    "sub": [
      "carousel-item",
      "carousel-media-item"
    ]
  },
  {
    "group": "Layout",
    "name": "Spacer",
    "slug": "spacer",
    "description": "Flexible empty space. You almost never need it: use the default gap.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Layout",
    "name": "Divider",
    "slug": "divider",
    "description": "A line between two groups: horizontal, or vertical with axis \"vertical\" in a Row.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Layout",
    "name": "Tabs",
    "slug": "tabs",
    "description": "Tabs that show one panel at a time. Each tab has a title and the id of its panel component: \"tabs\":[{\"title\":\"Specs\",\"child\":\"specs\"}].",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Title",
    "slug": "title",
    "description": "A heading in a Card or next to another component; a heading alone is markdown. Size \"2xl\" at most once per surface, \"lg\" for sections. \"sm\" is an h4, \"md\"/\"lg\" an h3 (default \"md\"), \"xl\" and up an h2. Bold unless strong is false.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Text",
    "slug": "text",
    "description": "Body text in a Card or next to another component; a paragraph alone is markdown outside the fence. Color \"default\" or \"secondary\". `text` takes inline markdown (**bold**, *italic*, ~~strike~~, ++underline++, `code`, [link](url)). `children` ids render inline after it, e.g. a Badge.",
    "slots": [
      "children: multiple"
    ],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Caption",
    "slug": "caption",
    "description": "Small secondary text: a hint under a control, or a label in a Row. `text` can have inline markdown.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Label",
    "slug": "label",
    "description": "The label of a form field.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Bold",
    "slug": "bold",
    "description": "Bold inline text.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Italic",
    "slug": "italic",
    "description": "Italic inline text.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Underline",
    "slug": "underline",
    "description": "Underlined inline text.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Strikethrough",
    "slug": "strikethrough",
    "description": "Struck-through inline text.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Badge",
    "slug": "badge",
    "description": "A small status pill. Use the colors success, danger and warning only to show a status, not for decoration.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Blockquote",
    "slug": "blockquote",
    "description": "A block quotation with a line on the left. `text` can have inline markdown.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Code",
    "slug": "code",
    "description": "A block of code in a monospace font.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Markdown",
    "slug": "markdown",
    "description": "A block of GitHub-flavored markdown. Use it only next to other components, for example in a table cell or next to a chart. Markdown alone goes outside the fence.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Math",
    "slug": "math",
    "description": "A TeX math formula, typeset with KaTeX. Set block to true for a centered formula on its own line.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "ShimmerText",
    "slug": "shimmer-text",
    "description": "Text with a moving shimmer. It shows that something is loading or pending.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Link",
    "slug": "link",
    "description": "A link. Only http, https and mailto URLs work. It opens in a new tab.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Text",
    "name": "Tooltip",
    "slug": "tooltip",
    "description": "Shows `content` when the user points at or focuses `trigger`. `trigger`: one child id, a Text, Icon or Badge (not a Button or Link). `content`: one child id of short text, no links or buttons.",
    "slots": [
      "trigger: single",
      "content: single"
    ],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "Button",
    "slug": "button",
    "description": "Sends its onClick event; with href it opens the URL, with copy it copies the text. Variant \"primary\" for the one main Button in a Row. submit true submits the Form around it. Its children render instead of the label. With checks it is disabled while a check fails.",
    "slots": [
      "child: single",
      "children: multiple"
    ],
    "events": [
      "onClick: Sent when the user clicks the button."
    ],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "Pressable",
    "slug": "pressable",
    "description": "A layout container that the user can click or press with Enter or Space. It sends its onClick event, or opens href. A control inside it sends only its own event.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onVisible: Sent once, the first time the container scrolls into view. Use it to load more content lazily.",
      "onClick: Sent when the user clicks or presses the container."
    ],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "Form",
    "slug": "form",
    "description": "A layout container that is a form. It sends onSubmit when the user submits (a Button with submit true, or Enter in a field). Put its field values in the event context with { \"@path\": \"/x\" }.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "onSubmit: Sent when the user submits the form."
    ],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "TextField",
    "slug": "text-field",
    "description": "A text input, single-line unless variant is \"longText\". Bind value with { \"@path\": \"/x\" } to read what the user typed. Give it a label.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "TextArea",
    "slug": "text-area",
    "description": "A multi-line text input. Bind value with { \"@path\": \"/x\" } to read what the user typed. Give it a label.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "Select",
    "slug": "select",
    "description": "A dropdown list of options. Bind value with { \"@path\": \"/x\" } to read the chosen option. Give it a label.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "CheckBox",
    "slug": "check-box",
    "description": "A checkbox with a label. Bind value with { \"@path\": \"/x\" } to read its state, true or false.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "Radio",
    "slug": "radio",
    "description": "One radio button. Use RadioGroup instead, because it keeps the chosen value.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "RadioGroup",
    "slug": "radio-group",
    "description": "A group of radio buttons. The user chooses one option. Bind value with { \"@path\": \"/x\" } to read it. Give it a label.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "Slider",
    "slug": "slider",
    "description": "A range slider for a number between min and max. Bind value with { \"@path\": \"/x\" } to read the number. Give it a label.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "SegmentedControl",
    "slug": "segmented-control",
    "description": "A row of segments. The user chooses one option. Use it for 2 to 5 short options. Bind value with { \"@path\": \"/x\" } to read it.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "ChoicePicker",
    "slug": "choice-picker",
    "description": "Options as checkboxes or chips: pick one, or several with variant \"multipleSelection\". Its value is the list of chosen values. Give it a label.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Inputs",
    "name": "DateTimeInput",
    "slug": "date-time-input",
    "description": "A date picker, a time picker with enableTime, or both. timeStep (minutes) offers fixed times, e.g. 30 for a booking. The value is ISO 8601. Give it a label.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Data",
    "name": "Table",
    "slug": "table",
    "description": "A data table, in a plain Column, not a Card. Give \"columns\" and \"rows\", or \"children\": TableSection or TableRow ids, or a template { \"componentId\", \"path\" } repeating a TableRow per item. A component in a cell or header (Badge, Button, Icon, Text): { \"componentId\": \"<id>\" }, with the id in \"cellComponents\".",
    "slots": [
      "children: multiple",
      "cellComponents: multiple"
    ],
    "events": [],
    "sub": [
      "table-section",
      "table-row",
      "table-cell"
    ]
  },
  {
    "group": "Data",
    "name": "List",
    "slug": "list",
    "description": "A list in a Card or next to another component; a plain list of text is markdown. Give \"items\": an item with a value and no action is a key-value row (Price: $1,599). Or give \"children\": ListItem ids or a template. With \"action\" the user picks an item; the event context gets its index, label and value.",
    "slots": [
      "children: multiple"
    ],
    "events": [
      "action: Runs when the user picks an item. The args are the index, label and value of the item."
    ],
    "sub": [
      "list-item"
    ]
  },
  {
    "group": "Data",
    "name": "Chart",
    "slug": "chart",
    "description": "A bar, line, area, scatter, pie or donut chart. \"data\" is a list of objects. \"xKey\" is the field of the category. \"series\" are the value fields.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Data",
    "name": "Map",
    "slug": "map",
    "description": "A map with markers; with \"route\" a line connects them in order. Bind \"selected\" to get the label of the marker the user picks. Without maps it shows a list of the places.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Media",
    "name": "Image",
    "slug": "image",
    "description": "An image from a URL. A click opens it full-screen. Set description to say what the image shows, unless it is only decoration.",
    "slots": [],
    "events": [
      "onOverlayClick: Sent when the user clicks the actionOverlay button and it has no href."
    ],
    "sub": []
  },
  {
    "group": "Media",
    "name": "Icon",
    "slug": "icon",
    "description": "A Lucide icon by kebab-case name (for example \"arrow-right\"), or an A2UI icon name (for example \"arrowBack\"). Set label when no text next to the icon says what it means.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Media",
    "name": "Favicon",
    "slug": "favicon",
    "description": "The favicon of the site at a URL.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Media",
    "name": "Svg",
    "slug": "svg",
    "description": "A vector drawing from primitive shapes (paths, circles, rects, lines, texts). Colors take text color tokens or CSS colors.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Media",
    "name": "Video",
    "slug": "video",
    "description": "A video file URL (optional captions) or a YouTube link, privacy-enhanced: the poster shows until play. Other video sites show as a link. Set title.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Media",
    "name": "AudioPlayer",
    "slug": "audio-player",
    "description": "An audio player for an audio file URL, with the description above it.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Media",
    "name": "HtmlView",
    "slug": "html-view",
    "description": "Raw HTML in a fully sandboxed iframe: no scripts, no same-origin access. Set title to name the content.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Feedback and overlay",
    "name": "PulseIndicator",
    "slug": "pulse-indicator",
    "description": "A small dot that pulses, for example next to the text \"Live\". Set label when no text next to the dot says what it means.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Feedback and overlay",
    "name": "FlashcardFlip",
    "slug": "flashcard-flip",
    "description": "A card that shows the front text. A click or the Enter key flips it to the back text, and again to the front.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Feedback and overlay",
    "name": "Popover",
    "slug": "popover",
    "description": "A small overlay: exactly two children, one PopoverTrigger then one PopoverContent. A click on the trigger toggles it; Escape or a click outside closes it.",
    "slots": [
      "children: multiple"
    ],
    "events": [],
    "sub": [
      "popover-trigger",
      "popover-content"
    ]
  },
  {
    "group": "Feedback and overlay",
    "name": "Modal",
    "slug": "modal",
    "description": "A dialog over the page. A click on the trigger (a Button or a Text) opens the content in the dialog. Escape, the close button or a click on the backdrop closes it.",
    "slots": [
      "trigger: single",
      "content: single"
    ],
    "events": [],
    "sub": []
  },
  {
    "group": "Composites",
    "name": "LinkCard",
    "slug": "link-card",
    "description": "A preview of a URL: favicon and domain, title, description, thumbnail. A click opens it in a new tab, or sends onClick when bound. For sources, articles and products with a page.",
    "slots": [],
    "events": [
      "onClick: Sent when the user clicks the card, instead of the link."
    ],
    "sub": []
  },
  {
    "group": "Composites",
    "name": "Citation",
    "slug": "citation",
    "description": "An inline source marker ([1]) showing title, snippet and link on hover or click. Put it right after the sentence it supports, as a child of a Text or in a Row.",
    "slots": [],
    "events": [],
    "sub": []
  },
  {
    "group": "Composites",
    "name": "FollowUp",
    "slug": "follow-up",
    "description": "Suggested next prompts as pills; a click sends the pill's message as the user's next turn, no event needed. At the end of a surface, two to four short items.",
    "slots": [],
    "events": [
      "onFollowUp: Sent when the user clicks a pill. The args carry the message of the pill."
    ],
    "sub": []
  },
  {
    "group": "Composites",
    "name": "EntityCard",
    "slug": "entity-card",
    "description": "A card for one product, place, person or listing: image, title, subtitle, description, a price or meta line, badge, rating and up to three buttons. href opens a page; onClick is sent when bound. Use a Grid of them for several things.",
    "slots": [],
    "events": [
      "onClick: Sent when the user clicks the card and it has no href.",
      "onAction: Sent when the user clicks a button without href. The args carry the label of the button."
    ],
    "sub": []
  },
  {
    "group": "Composites",
    "name": "ImageGrid",
    "slug": "image-grid",
    "description": "A gallery of images in a grid. A click opens the image full-screen, with arrows to the other images. layout \"bento\" makes the first image twice as large.",
    "slots": [],
    "events": [],
    "sub": []
  }
];
