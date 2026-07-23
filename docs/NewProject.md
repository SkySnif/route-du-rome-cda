# 👋 Start **Route du rome** new project from scratch

This documentation describe how to create the project **Route du rome** from scratch.

This project should not include any framework like **Reat** or **Vue**.
It will not have a back-end, only web UI/UX.
It should be able to be download an apllication (PWA) and work offline.

As dev tools **husky** will be used for the GIT convention rules' repect.

## 🛠 Quick Setup

Create the new project

```bash
pnpm create vite

 Project name:
│  route-du-rome-cda # you project name
│
◇  Select a framework:
│  Vanilla # No framework
│
◇  Select a variant:
│  TypeScript # Typescript has it'll be POO architecture

# add node
pnpm i --save-dev @types/node

# Add husky for GIT commit    │
pnpm i husky

# Esling - find and fix code
pnpm i --save-dev eslint typescript typescript-eslint
pnpm i lint-staged --save-dev

pnpm add --save-dev prettier eslint-config-prettier
pnpm add --save-dev @eslint/js typescript-eslint
pnpm add --save-dev @commitlint/cli @commitlint/config-conventional

# Add vitest for testing & DOM for web test
pnpm add --save-dev vitest jsdom @testing-library/dom @testing-library/user-event

pnpm i  @vitest/coverage-v8

```


## :airplane: Remote development
For remote, and test configure the file `vite.config.ts`

```typescript
import { defineConfig, loadEnv } from 'vite'

const env = loadEnv(process.cwd(), '')

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: env.VITE_HOST ? env.VITE_HOST : 'localhost',
    port: env.VITE_PORT ? Number(env.VITE_PORT) : 5173,
  },
})
```

Create the file `.env`

```typescript
VITE_HOST=192.168.0.100 // REMOTE_IP or REMOTE HOSTNAME
VITE_PORT=5173 // PORT
```

if you run it in local (localhost) it's not nescessary to put the variables above in the .env.

:warning: **Do not forget to put `.env` in the `.gitignore` before commiting**

---

For vite test create the file `vitest.config.ts`

````typescript
import { fileURLToPath } from 'node:url'
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import viteConfig from './vite.config'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      globals: true,
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
      root: fileURLToPath(new URL('./', import.meta.url)),
      setupFiles: ['./tests/setup.ts'],
      coverage: {

        After this you should have an default vite project.

        run these command to run
        ```bash


        ```
        provider: 'v8',
        reporter: ['text', 'html'],
        exclude: [
          'node_modules/',
          'dist/',
          'tests/',
          '**/*.config.*',
          '**/main.ts',
        ],
      },
    },
  }),
)
````

## :car: start the application

After this you should have an default vite project.

run these command to run

```bash
pnpm dev
```

and check in an internet explorer you can see the Vite deault page

```
http:\\URL:PORT\

i.g: http:\\192.168.0.100:5173
```

## :dog: Configurer Husky

Copy the `.husky` directory from the company alredy configure.

add in the `package.json` the line

```yaml
'prepare': 'husky'
```

to link husky to the dev environment run the command

```bash
pnpm prepare
```

:warning: **The husky scripts neeed a lot of configuration as it use prettier; es-lint, commitlint.
Base is to use the default configuration from the template vite project
To test if the configuration is correct try to commit a minor change like README**

## :pencil: Font

In order to repect what has been done we'll use the nunito font and not in CND but directly embedded in the source.

Intall the font

```bash
npm install @fontsource-variable/nunito-sans
```

configure the css file

```css
body {
  font-family: 'Nunito Sans Variable', sans-serif;
}
```

in the code after you can use it :
https://fontsource.org/fonts/nunito-sans/install

for full usage

```typescript
import '@fontsource-variable/nunito-sans/full-italic.css'
```

