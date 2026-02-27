export default function Exercise() {
  return (
    <div className="mt-8 p-5 bg-red-50 rounded-lg border-l-4 border-red-500 text-left max-w-[600px] w-full">
      <h3 className="mt-0 text-red-700 text-xl font-bold mb-3">
        Exercise: Move to the React Starter Repo
      </h3>
      <p className="mb-4 text-gray-700">
        Notice how similar the React code is to HTML! Instead of writing more
        code in this repository, let's move to a real React project setup.
      </p>
      <ol className="mb-0 list-decimal pl-5 space-y-2 text-gray-700">
        <li>
          Open the <strong>React Starter Repository</strong> provided by your
          instructor.
        </li>
        <li>Clone or download the repository to your computer.</li>
        <li>
          Open it in your terminal and run{" "}
          <code className="bg-white px-1 py-0.5 rounded border border-gray-200 text-sm">
            npm install
          </code>{" "}
          to install dependencies.
        </li>
        <li>
          Start the dev server with{" "}
          <code className="bg-white px-1 py-0.5 rounded border border-gray-200 text-sm">
            npm run dev
          </code>
          .
        </li>
        <li>
          Open the project in your editor. Find the exercise 7 component, and
          try adding a second button that resets the count to 0!
        </li>
      </ol>
    </div>
  );
}
