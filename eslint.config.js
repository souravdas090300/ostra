import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"],
  },
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "no-console": "error",
      // Server components legitimately call Date.now() while fetching data;
      // the React Compiler purity rule false-positives on them.
      "react-hooks/purity": "off",
    },
  },
  {
    files: ["lib/log.ts", "scripts/**/*"],
    rules: {
      "no-console": "off",
    },
  },
  {
    files: ["tests/**/*"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "no-console": "off",
    },
  },
  {
    files: ["prisma/seed.ts"],
    rules: {
      "no-console": "off",
    },
  },
];

export default eslintConfig;
