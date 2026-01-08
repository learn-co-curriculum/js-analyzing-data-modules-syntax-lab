import js from "@eslint/js";

export default [
  js.configs.recommended,

  // Node files
  {
    files: ["**/*.js"],
    languageOptions: {
      globals: {
        // Node globals
        process: "readonly",
        console: "readonly",
        __dirname: "readonly",
        module: "readonly",
        require: "readonly",
      },
    },
  },

  // Jest test files
  {
    files: ["test/**/*.js"],
    languageOptions: {
      globals: {
        describe: "readonly",
        test: "readonly",
        expect: "readonly",
        beforeEach: "readonly",
        afterEach: "readonly",
      },
    },
  },
];
