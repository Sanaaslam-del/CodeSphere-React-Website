export const categories = [
  { name: 'HTML & CSS', slug: 'html-css', icon: 'Code2', description: 'Build accessible page structure and confident layouts with HTML and CSS.' },
  { name: 'JavaScript', slug: 'javascript', icon: 'Braces', description: 'Learn the language behind interactive, data-driven websites.' },
  { name: 'React', slug: 'react', icon: 'Atom', description: 'Build reusable interfaces and reason clearly about UI state.' },
  { name: 'Tailwind CSS', slug: 'tailwind-css', icon: 'Wind', description: 'Create responsive interfaces with consistent utility-first styling.' },
  { name: 'Frontend Projects', slug: 'projects', icon: 'PanelsTopLeft', description: 'Practice real frontend skills with scoped, achievable project ideas.' },
  { name: 'AI & Technology', slug: 'ai-technology', icon: 'Sparkles', description: 'Understand modern developer tools and use them thoughtfully.' },
]

export const articles = [
  {
    id: 1, slug: 'html-semantic-elements-guide', title: 'A Beginner’s Guide to Semantic HTML',
    category: 'HTML & CSS', read: '8 min read', date: 'Nov 18, 2026', level: 'Beginner',
    excerpt: 'Choose meaningful HTML elements to make pages easier to navigate, understand and maintain.',
    sections: [
      {
        id: 'what-semantic-html-means', title: 'What semantic HTML means',
        paragraphs: ['HTML is both a way to describe content and the structure browsers expose to assistive technology. A semantic element communicates the role of its contents; a generic div communicates no such role on its own.', 'Use an element because its meaning fits the content, not because its default appearance looks convenient. CSS can change presentation without changing the meaning of the markup.'],
        code: { language: 'html', value: `<header>
  <a href="/">CodeSphere</a>
  <nav aria-label="Main navigation">
    <a href="/tutorials">Tutorials</a>
  </nav>
</header>

<main>
  <article>
    <h1>Learning semantic HTML</h1>
    <p>A useful introduction to page structure.</p>
  </article>
</main>` },
      },
      {
        id: 'choose-the-right-landmark', title: 'Choose the right page landmarks',
        paragraphs: ['Use header and footer for the introductory and closing areas of a page or section. A nav contains a group of important navigation links; main identifies the page’s primary content and should normally appear once.', 'An article is a self-contained piece that could make sense on its own, such as a tutorial or news story. Use section for a themed grouping, ideally with a heading. A div remains useful when you only need a styling or layout wrapper.'],
        points: ['Use aside for related, supplementary content.', 'Do not choose section just to create a visual box; use a neutral div when there is no distinct topic.'],
      },
      {
        id: 'build-a-clear-heading-outline', title: 'Build a clear heading outline',
        paragraphs: ['Start each page with one descriptive h1, then use h2 for its main topics and h3 for subtopics within an h2. Headings help all readers scan a page and let assistive-technology users navigate by topic.', 'Do not pick a heading level just to get a certain font size. Keep the document outline logical and style it with CSS.'],
      },
      {
        id: 'make-links-and-controls-clear', title: 'Make links and controls clear',
        paragraphs: ['A link should describe its destination, while a button should describe the action it performs. For example, “Read the Flexbox guide” is more useful than repeating “Click here.”', 'Every form field needs a programmatically associated label. Add alternative text to meaningful images; use an empty alt attribute for purely decorative images so they are not announced unnecessarily.'],
      },
    ],
    references: [
      { title: 'MDN: Semantics in HTML', url: 'https://developer.mozilla.org/en-US/docs/Glossary/Semantics#semantics_in_html' },
    ],
    exercise: {
      prompt: 'Create a small recipe page and choose HTML elements for their meaning rather than their default appearance.',
      checks: ['Use header, nav, main, article and footer only where their roles fit.', 'Give the page a descriptive heading structure and label every form control.', 'Navigate the page with a keyboard and check that landmarks make sense.'],
    },
  },
  {
    id: 2, slug: 'css-flexbox-explained', title: 'CSS Flexbox Explained with Practical Examples',
    category: 'HTML & CSS', read: '9 min read', date: 'Nov 15, 2026', level: 'Beginner',
    excerpt: 'Understand Flexbox axes, alignment and wrapping, then use them to build a responsive toolbar.',
    sections: [
      {
        id: 'the-flex-container', title: 'Start with a flex container',
        paragraphs: ['Flexbox is a one-dimensional layout model: it distributes items along a main axis and aligns them across a perpendicular cross axis. Set display: flex on the parent to make its direct children flex items.', 'The default direction is row. Changing flex-direction changes the main axis, so alignment properties should be understood relative to that direction.'],
        code: { language: 'css', value: `.toolbar {
  display: flex;
  align-items: center;
  gap: 1rem;
}` },
      },
      {
        id: 'main-axis-and-cross-axis', title: 'Understand the two axes',
        paragraphs: ['With flex-direction: row, justify-content works horizontally and align-items works vertically. With flex-direction: column, those axes switch: justify-content distributes items vertically and align-items positions them horizontally.', 'Use gap for consistent space between items instead of adding margins to each child. This is especially helpful when items wrap onto another line.'],
        code: { language: 'css', value: `.toolbar {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}` },
      },
      {
        id: 'make-flex-items-wrap', title: 'Let items wrap on small screens',
        paragraphs: ['A long row can overflow a narrow screen. flex-wrap: wrap lets items move onto another line when they no longer fit. Combine it with a gap so both rows and columns retain consistent spacing.', 'If one item should take remaining room, give it flex: 1; add min-width: 0 when its text needs permission to shrink inside a flex item.'],
        code: { language: 'css', value: `.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

.toolbar-search {
  flex: 1 1 14rem;
  min-width: 0;
}` },
      },
      {
        id: 'when-to-use-flexbox', title: 'Know when Flexbox is the right tool',
        paragraphs: ['Flexbox is a good fit for a row of controls, a navigation bar, a group of buttons, or vertically centering an item within a component.', 'For a layout that needs precise rows and columns at the same time, CSS Grid is usually easier to reason about. The two tools can also be combined: Grid for the page and Flexbox inside individual cards.'],
      },
    ],
    references: [
      { title: 'MDN: Basic concepts of Flexbox', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts' },
    ],
    exercise: {
      prompt: 'Build a toolbar with a brand, search field and two action buttons using Flexbox.',
      checks: ['Let the search field use remaining space without forcing overflow.', 'Allow controls to wrap on a narrow screen.', 'Try both row and column directions and explain which axis each alignment property affects.'],
    },
  },
  {
    id: 3, slug: 'javascript-array-methods', title: '5 JavaScript Array Methods You Should Know',
    category: 'JavaScript', read: '9 min read', date: 'Nov 12, 2026', level: 'Beginner',
    excerpt: 'Use map, filter, find, reduce and forEach to transform and inspect collections clearly.',
    sections: [
      {
        id: 'transform-with-map', title: 'Transform items with map',
        paragraphs: ['map calls a function for each array item and returns a new array containing the returned values. Use it when the output should have one result for every input item.', 'It does not change the original array. Return a value from the callback; a callback with braces but no return produces undefined entries.'],
        code: { language: 'js', value: `const prices = [12, 25, 40];
const pricesWithTax = prices.map(price => price * 1.1);

console.log(pricesWithTax); // [13.2, 27.5, 44]` },
      },
      {
        id: 'keep-matching-items-with-filter', title: 'Keep matching items with filter',
        paragraphs: ['filter returns a new array containing only the items for which its callback returns a truthy value. It is useful for search results, category filters and validation.', 'The original array stays unchanged, so the filtered result can be rendered without modifying shared data.'],
        code: { language: 'js', value: `const scores = [42, 78, 91, 65];
const passingScores = scores.filter(score => score >= 60);

console.log(passingScores); // [78, 91, 65]` },
      },
      {
        id: 'find-a-single-item', title: 'Find one matching item',
        paragraphs: ['find returns the first matching item, or undefined if nothing matches. Use it when you need one record, such as the article with a particular slug.', 'Use findIndex instead if the index is what you need, and always handle the case where no match exists.'],
        code: { language: 'js', value: `const users = [{ id: 'a1', name: 'Ari' }, { id: 'b2', name: 'Noor' }];
const user = users.find(item => item.id === 'b2');

console.log(user?.name); // Noor` },
      },
      {
        id: 'combine-values-with-reduce', title: 'Combine values with reduce',
        paragraphs: ['reduce carries an accumulator through an array and returns one final value. Give it an initial value so empty arrays have a predictable result and the accumulator type is clear.', 'For a simple total, a loop or a descriptive helper may be easier for new readers. Choose reduce when combining values genuinely makes the code clearer.'],
        code: { language: 'js', value: `const cart = [{ price: 8 }, { price: 12 }];
const total = cart.reduce((sum, item) => sum + item.price, 0);

console.log(total); // 20` },
      },
      {
        id: 'run-a-side-effect-with-foreach', title: 'Use forEach for side effects',
        paragraphs: ['forEach calls a function once for each item and returns undefined. It can be useful for logging or calling an API, but it is not a replacement for map when you need a new array.', 'These methods do not await asynchronous callbacks. For sequential asynchronous work, use a for...of loop with await rather than expecting forEach to wait.'],
      },
    ],
    references: [
      { title: 'MDN: Array', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array' },
    ],
    exercise: {
      prompt: 'Given an array of study tasks, derive a list of unfinished task names and the total minutes assigned to every task.',
      checks: ['Use filter for unfinished tasks and map for their names.', 'Use reduce with an initial total of zero.', 'Check the result for an empty array as well as a populated one.'],
    },
  },
  {
    id: 4, slug: 'react-components-props', title: 'React Components and Props for Beginners',
    category: 'React', read: '9 min read', date: 'Nov 10, 2026', level: 'Beginner',
    excerpt: 'Split an interface into reusable components and pass the data each component needs.',
    sections: [
      {
        id: 'a-component-is-a-function', title: 'A component describes a piece of UI',
        paragraphs: ['A React function component receives inputs and returns a description of the interface. Component names begin with a capital letter so JSX can distinguish components from built-in HTML elements.', 'Keep each component focused on a clear responsibility. A page may compose a header, article card and footer without each one needing to know how the entire application works.'],
        code: { language: 'jsx', value: `function Greeting() {
  return <h2>Welcome to CodeSphere</h2>;
}

export default function App() {
  return <main><Greeting /></main>;
}` },
      },
      {
        id: 'pass-data-with-props', title: 'Pass data through props',
        paragraphs: ['Props are values a parent passes to a child. They let one component render different content without duplicating its markup.', 'Treat props as read-only. If a value needs to change because of user interaction, keep that changing value in state and pass it down as a prop.'],
        code: { language: 'jsx', value: `function ArticleCard({ title, readTime }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{readTime} min read</p>
    </article>
  );
}

<ArticleCard title="CSS Grid Basics" readTime={7} />` },
      },
      {
        id: 'render-collections-with-keys', title: 'Render lists with stable keys',
        paragraphs: ['When rendering an array, give each sibling a key that stays associated with the same item. A database ID or permanent slug is usually a better key than the array index.', 'Keys help React understand which items were added, removed or moved. They are only used by React and are not passed to the component as an ordinary prop.'],
        code: { language: 'jsx', value: `const articles = [{ slug: 'grid', title: 'CSS Grid Basics' }];

function ArticleList() {
  return articles.map(article => (
    <ArticleCard key={article.slug} title={article.title} readTime={7} />
  ));
}` },
      },
      {
        id: 'compose-components', title: 'Compose small components',
        paragraphs: ['Prefer composing a few focused components over one large component with many unrelated branches. This makes it easier to find the source of a layout or behavior change.', 'When two components share repeated markup, extract a reusable component only when their shared behavior and meaning are genuinely the same. Clear data flow is more valuable than minimizing line count.'],
      },
    ],
    references: [
      { title: 'React: Your First Component', url: 'https://react.dev/learn/your-first-component' },
      { title: 'React: Passing Props to a Component', url: 'https://react.dev/learn/passing-props-to-a-component' },
      { title: 'React: Rendering Lists', url: 'https://react.dev/learn/rendering-lists' },
    ],
    exercise: {
      prompt: 'Create a reusable status badge that receives its label and visual tone as props, then render badges from an array.',
      checks: ['Keep the component independent of the full page.', 'Use a stable ID from each item as its list key.', 'Treat props as read-only and use semantic markup for any interactive control.'],
    },
  },
  {
    id: 5, slug: 'tailwind-responsive-design', title: 'Responsive Design with Tailwind CSS',
    category: 'Tailwind CSS', read: '8 min read', date: 'Nov 07, 2026', level: 'Beginner',
    excerpt: 'Build from a small-screen layout and add breakpoint utilities only when the design needs them.',
    sections: [
      {
        id: 'mobile-first-utilities', title: 'Start with the narrow layout',
        paragraphs: ['Tailwind’s responsive variants are mobile-first. A utility without a prefix applies at every width; a prefixed utility applies from that breakpoint upward.', 'Begin with readable content and a single-column layout. Add columns, larger spacing or a wider navigation only when the available width supports them.'],
        code: { language: 'jsx', value: `<main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
  <h1 className="text-3xl font-bold sm:text-4xl">Tutorial library</h1>
</main>` },
      },
      {
        id: 'adapt-a-grid', title: 'Adapt a grid across breakpoints',
        paragraphs: ['Use grid-cols-1 as a safe default, then increase the column count at a breakpoint where the cards remain readable. Choose the breakpoint based on the content rather than a specific device model.', 'Use gap utilities instead of hard-coded card margins so spacing stays consistent when the number of columns changes.'],
        code: { language: 'jsx', value: `<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
  {articles.map(article => (
    <ArticleCard key={article.slug} article={article} />
  ))}
</div>` },
      },
      {
        id: 'keep-controls-usable', title: 'Keep navigation and controls usable',
        paragraphs: ['A desktop navigation may need to become a menu button on narrow screens. Ensure the button has an accessible name, exposes whether it is expanded and can be operated with a keyboard.', 'Search inputs, filters and buttons should have comfortable touch targets. Check that long labels wrap and that controls do not force the page wider than the viewport.'],
      },
      {
        id: 'test-real-content-widths', title: 'Test content at useful widths',
        paragraphs: ['Resize the browser gradually rather than testing only a phone preset and a desktop preset. Look for overflow, clipped labels, awkward line lengths and cards that become too narrow.', 'Test real headings and paragraphs: placeholder text often hides wrapping bugs that appear with longer content.'],
      },
    ],
    references: [
      { title: 'Tailwind CSS: Responsive Design', url: 'https://tailwindcss.com/docs/responsive-design' },
    ],
    exercise: {
      prompt: 'Build a three-card learning path grid that starts as one column and gains columns only when the content has room.',
      checks: ['Use unprefixed utilities for the narrow layout and breakpoint variants for wider layouts.', 'Check the layout at 320px and at an intermediate width.', 'Make sure long text wraps instead of widening the page.'],
    },
  },
  {
    id: 6, slug: 'build-first-portfolio-project', title: 'Plan Your First Frontend Portfolio Project',
    category: 'Frontend Projects', read: '7 min read', date: 'Nov 03, 2026', level: 'Beginner',
    excerpt: 'Scope a small project, choose meaningful features and explain what you learned.',
    sections: [
      {
        id: 'choose-a-specific-problem', title: 'Choose a problem with a clear user',
        paragraphs: ['A useful first project solves one small problem for a specific user. A study planner might help a student see the next task and mark a session complete; it does not need accounts, billing or a cloud database.', 'Write a short goal sentence and list what the user must be able to do. If the list keeps growing, postpone extra ideas until the first version works.'],
      },
      {
        id: 'plan-the-interface', title: 'Plan the interface before polishing it',
        paragraphs: ['Sketch the page structure and identify repeated pieces such as navigation, cards and form fields. Decide what should happen when the list is empty, the search has no matches or a form is invalid.', 'Build semantic structure and a working small-screen layout before fine visual details. This catches layout decisions that would otherwise be expensive to undo.'],
        code: { language: 'text', value: `First version checklist
- Show the current tasks
- Add and complete a task
- Explain an empty list
- Work with keyboard and touch
- Fit a narrow mobile screen` },
      },
      {
        id: 'build-a-small-first-version', title: 'Build the smallest complete version',
        paragraphs: ['Finish one end-to-end user flow before adding optional features. For a task planner, that could mean entering a task, seeing it in the list and marking it complete.', 'Keep data local in component state when persistence is not required. Do not describe local demo data as a server feature or promise that it survives a page refresh.'],
      },
      {
        id: 'document-what-you-learned', title: 'Explain the work honestly',
        paragraphs: ['A strong project description says who it helps, what it can do, which technologies it uses and what you learned. Mention limitations such as demo-only storage instead of implying a backend exists.', 'Include a concise setup guide and verify that another person can run the project. Accessibility, responsive behavior and clear error states are valuable parts of the work, not just decoration.'],
      },
    ],
    references: [
      { title: 'MDN: Your First Website', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website' },
    ],
    exercise: {
      prompt: 'Plan a portfolio for one specific audience and build the smallest complete version that helps that audience understand your work.',
      checks: ['Write one sentence describing the visitor and the problem the page solves.', 'Show three real project summaries with accurate features and working links.', 'Test the contact action and narrow-screen layout; do not claim a demo feature is live.'],
    },
  },
  {
    id: 7, slug: 'ai-tools-for-developers', title: 'How Developers Can Use AI Tools Responsibly',
    category: 'AI & Technology', read: '8 min read', date: 'Oct 29, 2026', level: 'All levels',
    excerpt: 'Use AI to explore ideas and understand code while verifying suggestions and protecting private data.',
    sections: [
      {
        id: 'use-ai-for-learning', title: 'Use AI as a learning assistant',
        paragraphs: ['An AI coding assistant can explain an unfamiliar error, compare two approaches or suggest test cases. Ask for the reasoning and constraints, not only a block of code to paste.', 'Treat generated output as a draft. The assistant may misunderstand your codebase, use an outdated API or omit an important edge case.'],
      },
      {
        id: 'verify-the-result', title: 'Verify every suggestion',
        paragraphs: ['Read each changed line and compare the behavior with the requirement. Run the relevant tests, check boundary cases and confirm that the code follows the project’s actual dependency versions.', 'For security-sensitive code, review input handling, authorization and data exposure carefully. A confident explanation is not proof that an implementation is safe or correct.'],
        code: { language: 'text', value: `Before accepting generated code:
1. Identify its assumptions
2. Compare it with the installed API
3. Test success and failure cases
4. Review privacy and security impact
5. Keep only changes you understand` },
      },
      {
        id: 'protect-private-information', title: 'Protect private information',
        paragraphs: ['Do not paste passwords, access tokens, personal records or private source code into a third-party tool unless your organization has explicitly approved that service and use.', 'Share the smallest sanitized example that explains the problem. Remove credentials and customer data before asking for help.'],
      },
      {
        id: 'keep-your-own-judgment', title: 'Keep responsibility with the developer',
        paragraphs: ['You remain responsible for code you ship, including code proposed by an assistant. Be prepared to explain how it works, what it can fail on and how it is tested.', 'Use AI to reduce friction in learning, not to skip understanding. If you cannot explain a suggestion, ask for a smaller explanation or implement it yourself.'],
      },
    ],
    exercise: {
      prompt: 'Ask a coding assistant to explain a small, non-sensitive function and suggest one edge-case test.',
      checks: ['Remove credentials and personal data before sharing code.', 'Verify every API claim against the official documentation for your installed version.', 'Run the suggested test and explain why its expected result is correct.'],
    },
  },
  {
    id: 8, slug: 'javascript-dom-events', title: 'Understanding DOM Events in JavaScript',
    category: 'JavaScript', read: '8 min read', date: 'Oct 25, 2026', level: 'Beginner',
    excerpt: 'Connect user actions to your interface with event listeners, form events and delegation.',
    sections: [
      {
        id: 'listen-for-events', title: 'Listen for an event',
        paragraphs: ['An event represents something that happened, such as a click, a key press or a form submission. addEventListener registers a function to run when that event occurs.', 'Keep the callback focused on the action and remove listeners when manually managing long-lived elements that may be discarded.'],
        code: { language: 'js', value: `const button = document.querySelector('#show-message');

button.addEventListener('click', () => {
  console.log('The button was activated');
});` },
      },
      {
        id: 'handle-form-events', title: 'Handle forms with submit',
        paragraphs: ['Listen for the form submit event instead of only a button click. This also covers keyboard submission and other ways the browser can submit a form.', 'Call preventDefault only when JavaScript will handle the submission. Check the input values and give the user visible feedback when something needs attention.'],
        code: { language: 'js', value: `const form = document.querySelector('#signup');

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get('email'));
});` },
      },
      {
        id: 'understand-event-bubbling', title: 'Understand event bubbling',
        paragraphs: ['Many events bubble from the target element through its ancestors. A listener on a parent can inspect event.target to find which child initiated the event.', 'Event delegation can reduce the number of listeners for a large or changing list. Check that the target really matches the expected element before acting.'],
        code: { language: 'js', value: `const list = document.querySelector('#tasks');

list.addEventListener('click', event => {
  const button = event.target.closest('[data-action="remove"]');
  if (!button || !list.contains(button)) return;
  button.closest('li')?.remove();
});` },
      },
      {
        id: 'use-native-controls', title: 'Prefer controls with built-in behavior',
        paragraphs: ['A real button already supports keyboard activation and communicates its role to assistive technology. Use a button for an action and an anchor for navigation rather than recreating those behaviors on a generic div.', 'If custom behavior is required, provide a clear accessible name, keyboard interaction and visible focus styling.'],
      },
    ],
    references: [
      { title: 'MDN: EventTarget.addEventListener()', url: 'https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener' },
      { title: 'MDN: Event bubbling', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling' },
    ],
    exercise: {
      prompt: 'Create a list where one listener on the parent handles clicks on each item’s remove button.',
      checks: ['Use closest() and confirm the matched button belongs to the list.', 'Keep the action available from the keyboard with a real button.', 'Test clicks on both the button text and an icon nested inside it.'],
    },
  },
  {
    id: 9, slug: 'accessible-html-forms', title: 'Build More Accessible HTML Forms',
    category: 'HTML & CSS', read: '8 min read', date: 'Oct 21, 2026', level: 'Beginner',
    excerpt: 'Use labels, helpful input types and clear validation feedback to make forms easier to complete.',
    sections: [
      {
        id: 'associate-labels-and-fields', title: 'Give every field a real label',
        paragraphs: ['A label tells people what information belongs in a field. Wrapping the input in a label or matching for and id attributes creates a programmatic association that also enlarges the clickable label area.', 'Placeholder text is a hint, not a replacement for a label: it disappears as the user types and may have low contrast.'],
        code: { language: 'html', value: `<label for="email">Email address</label>
<input id="email" name="email" type="email" autocomplete="email" required>` },
      },
      {
        id: 'use-appropriate-input-types', title: 'Use browser input types',
        paragraphs: ['Choose an input type that matches the data, such as email for an email address. Browsers can offer a suitable mobile keyboard and basic validation for recognized types.', 'Use required only when a value is genuinely needed. Add autocomplete tokens where they accurately describe common personal details and use maxlength to set a sensible limit when appropriate.'],
      },
      {
        id: 'write-helpful-error-messages', title: 'Make validation errors useful',
        paragraphs: ['Tell users what needs to change, associate each error with its field using aria-describedby and mark invalid fields with aria-invalid. Do not rely on color alone to explain an error.', 'After a failed submission, consider focusing the first invalid field or presenting a linked summary. After a successful frontend-only demo, clearly state whether anything was actually sent or saved.'],
        code: { language: 'html', value: `<label for="name">Name</label>
<input id="name" name="name" aria-invalid="true"
  aria-describedby="name-error" required>
<p id="name-error" role="alert">Enter your name.</p>` },
      },
    ],
    references: [
      { title: 'W3C WAI: Labeling Controls', url: 'https://www.w3.org/WAI/tutorials/forms/labels/' },
      { title: 'W3C WAI: User Notifications', url: 'https://www.w3.org/WAI/tutorials/forms/notifications/' },
    ],
    exercise: {
      prompt: 'Build a short signup form and test its empty, invalid and successful states.',
      checks: ['Associate a visible label with each field and use an appropriate input type.', 'Connect each validation message to its field and move focus to the first invalid field.', 'Announce the final result with a status message that does not rely on color alone.'],
    },
  },
  {
    id: 10, slug: 'css-grid-layout-basics', title: 'CSS Grid Layout: A Practical Starting Point',
    category: 'HTML & CSS', read: '8 min read', date: 'Oct 17, 2026', level: 'Beginner',
    excerpt: 'Arrange content in two dimensions and create responsive card grids without fixed widths.',
    sections: [
      {
        id: 'define-grid-columns', title: 'Define the columns you need',
        paragraphs: ['CSS Grid is a two-dimensional layout system. It can control rows and columns together, which makes it useful for page layouts and card collections.', 'The repeat and minmax functions let a grid express flexible column sizing. minmax(0, 1fr) is useful when long content might otherwise force a track wider than its container.'],
        code: { language: 'css', value: `.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}` },
      },
      {
        id: 'make-a-grid-responsive', title: 'Make the grid adapt to available space',
        paragraphs: ['For a fixed number of columns at known breakpoints, use media queries to move from one column to two and then three. This makes the design easy to understand and control.', 'For collections that should fill any available space automatically, auto-fit with minmax can choose the number of columns based on a minimum card width.'],
        code: { language: 'css', value: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.25rem;
}` },
      },
      {
        id: 'place-content-deliberately', title: 'Place content without fighting the grid',
        paragraphs: ['Use gap for spacing between tracks, and align-items or justify-items to control items inside their cells. Use grid-column when a particular item should span more than one column.', 'Avoid positioning every item with a hard-coded row and column unless the content order is intentionally fixed; flexible placement adapts better when the number of items changes.'],
      },
    ],
    references: [
      { title: 'MDN: Basic concepts of grid layout', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Basic_concepts' },
    ],
    exercise: {
      prompt: 'Lay out a set of project cards with CSS Grid so the number of columns adapts to the available width.',
      checks: ['Use flexible track sizing instead of fixed card widths.', 'Check that a single card and an uneven final row still look intentional.', 'Test a long title at 320px and confirm there is no horizontal page overflow.'],
    },
  },
  {
    id: 11, slug: 'javascript-async-await', title: 'JavaScript async and await, Step by Step',
    category: 'JavaScript', read: '9 min read', date: 'Oct 13, 2026', level: 'Intermediate',
    excerpt: 'Read promise-based code in order and handle network failures explicitly.',
    sections: [
      {
        id: 'what-async-returns', title: 'Understand what async returns',
        paragraphs: ['Calling an async function always returns a Promise. A returned value becomes the promise’s fulfilled value, while a thrown error becomes a rejected promise.', 'await pauses the rest of that async function until a promise settles. It does not block the browser’s entire JavaScript thread.'],
        code: { language: 'js', value: `async function getGreeting() {
  return 'Hello';
}

getGreeting().then(message => console.log(message));` },
      },
      {
        id: 'await-a-network-request', title: 'Await each request step',
        paragraphs: ['fetch resolves when a response arrives, including for HTTP error statuses such as 404. Check response.ok before treating the response body as successful application data.', 'Parsing JSON is asynchronous too. Returning response.json() lets the caller await it and handle parsing failures; use await inside a try block when this function needs to catch those failures itself.'],
        code: { language: 'js', value: `async function loadArticles() {
  const response = await fetch('/api/articles');
  if (!response.ok) {
    throw new Error(\`Request failed: \${response.status}\`);
  }
  return response.json();
}` },
      },
      {
        id: 'handle-failure-states', title: 'Handle failures and loading states',
        paragraphs: ['Catch errors at a boundary that can do something useful with them, such as showing an error message or retry option. Avoid swallowing an error and returning an empty list that looks like success.', 'In a UI, represent loading, success and failure explicitly. Prevent stale requests from updating a screen after the user has moved to another view.'],
        code: { language: 'js', value: `try {
  const articles = await loadArticles();
  renderArticles(articles);
} catch (error) {
  showError(error instanceof Error ? error.message : 'Unable to load articles.');
}` },
      },
    ],
    references: [
      { title: 'MDN: async function', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function' },
      { title: 'MDN: Using the Fetch API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch' },
    ],
    exercise: {
      prompt: 'Write a small fetch helper and make its caller show distinct loading, success and error states.',
      checks: ['Test a successful JSON response and a non-2xx HTTP response.', 'Test a response whose body is not valid JSON.', 'Ensure an error is surfaced instead of returning an empty list that looks successful.'],
    },
  },
  {
    id: 12, slug: 'react-state-use-state', title: 'React State with useState: Keep the UI in Sync',
    category: 'React', read: '9 min read', date: 'Oct 09, 2026', level: 'Beginner',
    excerpt: 'Store values that change over time and update them without mutating existing state.',
    sections: [
      {
        id: 'state-and-rendering', title: 'State is data that changes the UI',
        paragraphs: ['useState gives a component a value that React remembers between renders and a setter that requests an update. When the value changes, React renders the component again with the new state.', 'A normal local variable does not trigger a render when reassigned. Use a local variable for a temporary calculation and state for information that needs to persist in the interface.'],
        code: { language: 'jsx', value: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}` },
      },
      {
        id: 'update-from-previous-state', title: 'Use updater functions for queued changes',
        paragraphs: ['When a new state depends on the previous state, pass a function to the setter. React can apply each updater to the latest queued value, which avoids relying on a captured value.', 'The updater should be pure: return the next state without changing the previous value.'],
        code: { language: 'jsx', value: `function addTwo() {
  setCount(current => current + 1);
  setCount(current => current + 1);
}` },
      },
      {
        id: 'update-objects-and-arrays-immutably', title: 'Replace objects and arrays instead of mutating',
        paragraphs: ['State updates should create a new object or array when changing nested data. Mutating the existing value can make changes hard for React and other code to detect.', 'Use the functional updater when the next value depends on the old one, and keep each state variable focused on information that changes together.'],
        code: { language: 'jsx', value: `const [profile, setProfile] = useState({ name: 'Sam', city: 'Lahore' });

setProfile(current => ({ ...current, city: 'Karachi' }));` },
      },
      {
        id: 'derive-values-from-state', title: 'Derive values instead of duplicating them',
        paragraphs: ['If a value can be calculated from existing props or state during render, calculate it instead of storing a second copy. Duplicated state can drift out of sync when one copy changes but the other does not.', 'For expensive calculations, measure first and then consider memoization. Do not add complexity before there is a real performance need.'],
      },
    ],
    references: [
      { title: 'React: State as a Component’s Memory', url: 'https://react.dev/learn/state-a-components-memory' },
      { title: 'React: Updating Objects in State', url: 'https://react.dev/learn/updating-objects-in-state' },
    ],
    exercise: {
      prompt: 'Build a task list where a user can add an item and toggle its completed state.',
      checks: ['Use a functional state updater when the next value depends on the previous one.', 'Create new arrays and objects rather than mutating existing state.', 'Derive the completed-task count from the list instead of storing a duplicate count.'],
    },
  },
  {
    id: 13, slug: 'tailwind-reusable-components', title: 'Organize Tailwind CSS for Reusable Components',
    category: 'Tailwind CSS', read: '8 min read', date: 'Oct 05, 2026', level: 'Intermediate',
    excerpt: 'Keep utility-first styles consistent by extracting repeated UI into clear components.',
    sections: [
      {
        id: 'keep-utilities-with-the-component', title: 'Keep styles close to their markup',
        paragraphs: ['Tailwind utilities make many visual decisions visible where the markup is written. Start by using utilities directly for one-off layouts and small components.', 'When the same meaningful pattern appears in several places, consider a component with a small set of explicit props instead of copying a long class string everywhere.'],
        code: { language: 'jsx', value: `function Button({ children, onClick }) {
  return (
    <button
      className="rounded-lg bg-blue-700 px-4 py-3 font-semibold text-white hover:bg-blue-800"
      onClick={onClick}
    >
      {children}
    </button>
  );
}` },
      },
      {
        id: 'make-responsive-styles-readable', title: 'Keep responsive variants readable',
        paragraphs: ['Group base, breakpoint and state variants in a predictable order. This makes it easier to see the small-screen behavior and the changes introduced at larger widths.', 'If a class expression becomes difficult to scan, split the component or extract a well-named helper rather than adding a class-merging dependency by default.'],
        code: { language: 'jsx', value: `<article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
  <h2 className="text-lg font-bold sm:text-xl">A clear heading</h2>
</article>` },
      },
      {
        id: 'build-accessible-interactions', title: 'Style interaction and accessibility states',
        paragraphs: ['Give interactive controls visible hover, focus-visible and disabled states. A focus ring helps keyboard users see which control will receive input.', 'Use semantic elements first: utility classes can style a button, but they do not make a generic div behave like one.'],
        code: { language: 'jsx', value: `<button className="rounded-lg bg-blue-700 px-4 py-3 text-white
  hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
  Save changes
</button>` },
      },
    ],
    references: [
      { title: 'Tailwind CSS: Styling with Utility Classes', url: 'https://tailwindcss.com/docs/styling-with-utility-classes' },
    ],
    exercise: {
      prompt: 'Make a reusable button component with primary and secondary variants using a small, explicit class map.',
      checks: ['Keep each class string discoverable by Tailwind rather than constructing class names dynamically.', 'Provide visible focus and disabled states.', 'Use a real button for actions and an anchor for navigation.'],
    },
  },
  {
    id: 14, slug: 'evaluate-ai-generated-code', title: 'How to Evaluate AI-Generated Code',
    category: 'AI & Technology', read: '8 min read', date: 'Oct 01, 2026', level: 'All levels',
    excerpt: 'Check assumptions, edge cases and project fit before adopting code suggested by an AI tool.',
    sections: [
      {
        id: 'ask-for-context', title: 'Give a small, sanitized example',
        paragraphs: ['A useful coding question includes the expected behavior, the actual behavior and the smallest relevant example. Remove credentials, private user data and unrelated source code before sharing anything with an external tool.', 'Ask the tool to state assumptions and explain which files or APIs its suggestion depends on. That gives you specific claims to verify.'],
      },
      {
        id: 'check-apis-and-assumptions', title: 'Check APIs and assumptions',
        paragraphs: ['Compare suggested names and options with the versions installed in your project. AI output can mix APIs from different versions or invent a method that does not exist.', 'Check whether the code matches your runtime, module system, accessibility requirements and error-handling conventions before adapting it.'],
      },
      {
        id: 'test-boundaries-and-failures', title: 'Test boundaries and failure cases',
        paragraphs: ['Do not test only the happy path. Try empty data, malformed input, slow or failed requests and repeated actions where those cases make sense for your feature.', 'Review observable behavior as well as tests: an error should be surfaced clearly, not hidden behind an empty success state.'],
        code: { language: 'text', value: `Review checklist
- Does the API exist in this project version?
- What happens for empty or invalid input?
- Are errors visible and recoverable?
- Is private data protected?
- Can I explain and maintain the result?` },
      },
      {
        id: 'keep-a-human-review', title: 'Keep the final review with a person',
        paragraphs: ['Automated suggestions can speed up exploration, but they cannot take responsibility for the result. Review the diff, run relevant tests and keep only changes you understand.', 'For decisions involving personal data, security or money, use the organization’s approved process and qualified review rather than relying on an AI response.'],
      },
    ],
    exercise: {
      prompt: 'Review a generated helper that catches every error and returns an empty array, then decide whether its behavior matches the requirement.',
      checks: ['Write down the expected behavior for invalid input and a failed request.', 'Replace any success-shaped fallback with an explicit error or documented empty state.', 'Run tests for the happy path and at least one failure case before accepting the change.'],
    },
  },
]

export const projects = [
  {
    slug: 'personal-portfolio', title: 'Personal Portfolio', type: 'Portfolio',
    description: 'A responsive personal site with an introduction, skills, projects and a contact section.',
    tags: ['React', 'CSS', 'Accessibility'], level: 'Beginner',
    objectives: ['Structure a page with semantic landmarks', 'Build a reusable project-card component', 'Make navigation and content work on mobile'],
    features: ['Short introduction and skills list', 'Project cards with clear links', 'Contact section with honest form behavior'],
  },
  {
    slug: 'study-task-planner', title: 'Study Task Planner', type: 'Productivity',
    description: 'A small dashboard to organize study sessions, filter tasks and track completed work.',
    tags: ['JavaScript', 'HTML', 'CSS'], level: 'Beginner',
    objectives: ['Render a collection of task data', 'Update UI state after user actions', 'Design clear empty and completed states'],
    features: ['Add and complete tasks', 'Filter active and completed tasks', 'Responsive summary of study progress'],
  },
  {
    slug: 'recipe-finder-ui', title: 'Recipe Finder UI', type: 'Web App',
    description: 'A searchable recipe interface with categories, recipe details and saved favorites.',
    tags: ['React', 'JavaScript', 'API practice'], level: 'Intermediate',
    objectives: ['Build controlled search and category filters', 'Represent loading, empty and error states', 'Practice accessible cards and dialogs'],
    features: ['Search by recipe name', 'Filter by category', 'Save favorites in local component state'],
  },
]
