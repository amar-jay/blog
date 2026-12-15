import js from "@eslint/js";
import markdown from "@eslint/markdown";
import typescript from "@typescript-eslint/eslint-plugin";
import typescriptParser from "@typescript-eslint/parser";
import astro from "eslint-plugin-astro";
import perfectionist from "eslint-plugin-perfectionist";
import regexp from "eslint-plugin-regexp";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

const typescriptFiles = ["**/*.{ts,tsx}"];
const astroFiles = ["**/*.astro"];
const codeFiles = ["**/*.{js,mjs,cjs,jsx,ts,tsx,astro}"];

export default defineConfig([
	globalIgnores(["dist/", ".astro/", ".github/", ".changeset/"]),
	{
		extends: [
			js.configs.recommended,
			perfectionist.configs["recommended-natural"],
			regexp.configs["flat/recommended"],
		],
		files: codeFiles,
		languageOptions: { globals: globals.node },
	},
	{
		extends: [typescript.configs["flat/recommended"]],
		files: [...typescriptFiles, ...astroFiles],
	},
	{
		extends: [
			typescript.configs["flat/strict-type-checked"],
			typescript.configs["flat/stylistic-type-checked"],
		],
		files: typescriptFiles,
		ignores: ["**/*.astro/**", "**/*.md/**"],
		languageOptions: {
			parserOptions: { project: "./tsconfig.json", tsconfigRootDir: import.meta.dirname },
		},
		rules: {
			"@typescript-eslint/no-deprecated": "error",
			"perfectionist/sort-enums": ["error", { ignoreCase: false, type: "alphabetical" }],
			"perfectionist/sort-interfaces": ["error", { ignoreCase: false, type: "alphabetical" }],
		},
	},
	{
		extends: [
			typescript.configs["flat/strict"],
			typescript.configs["flat/stylistic"],
		],
		files: astroFiles,
	},
	...astro.configs["flat/recommended"],
	...astro.configs["flat/jsx-a11y-recommended"],
	{
		files: astroFiles,
		languageOptions: { parserOptions: { parser: typescriptParser } },
		rules: {
			"astro/jsx-a11y/no-redundant-roles": ["error", { ol: ["list"], ul: ["list"] }],
		},
	},
	{
		files: [...typescriptFiles, ...astroFiles],
		rules: {
			"@typescript-eslint/no-require-imports": "warn",
			"@typescript-eslint/no-unused-vars": [
				"warn",
				{ ignoreRestSiblings: true, varsIgnorePattern: "Props" },
			],
		},
	},
	...markdown.configs.processor,
]);
