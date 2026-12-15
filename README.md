# Mortgage Calculator in React

A beginner-friendly version of the Frontend Mentor challenge. You'll use the HTML, CSS, and JavaScript you already know. React connects the form to the results panel.

## Run it

Extract the ZIP and double-click **Calculator.html** to try the finished app. This preview works offline.

To edit the React code and see your changes, double-click **Start Calculator.cmd** on Windows. The first run needs internet access to install the packages. Keep the terminal window open while you work. You can also open the extracted project folder in VS Code and run these commands. Node.js 22.12 or newer works with this project.

```powershell
npm.cmd install
npm.cmd run dev
```

## Read the code in this order

| File | What to look for |
| --- | --- |
| `src/App.jsx` | Start at `return (`. This is JSX, which looks like HTML. In JSX you write `className` instead of `class` and `htmlFor` instead of `for`. |
| `src/App.jsx` | Find `onSubmit={handleSubmit}`. Clicking Calculate or pressing Enter calls this JavaScript function. `FormData` reads each input by its `name`. |
| `src/App.jsx` | Find `useState`. It gives you a value and a function that updates it. `setResult(mortgage)` makes React show the results panel with the calculated amounts. |
| `src/styles.css` | This is regular CSS. The media queries near the end change the layout on wider screens. |
| `src/main.jsx` | Vite starts here. The file tells React to render `App` inside the `root` element in `index.html`. |

The calculator uses two pieces of state, `errors` and `result`. The browser holds the values you type until you submit the form. Read the mortgage formula later if you want to see how the numbers are worked out.

## Try it yourself

1. Calculate a **£300,000** repayment mortgage over **25 years** at **5.25%**. You should see **£1,797.74** monthly and **£539,322.94** in total.
2. Switch to **Interest Only** and calculate again. Try predicting whether the monthly payment will go up or down.
3. Start the development version using the commands above. In `App.jsx`, change “Results shown here” to “Ready to calculate” and save. Click **Clear All** and look at the panel. You just edited a React component.
4. Add `console.log(mortgage)` right before `setResult(mortgage)`. Open your browser's developer console and calculate again to see what React receives.

Design references, illustrations, and font files come from the supplied Frontend Mentor challenge.
