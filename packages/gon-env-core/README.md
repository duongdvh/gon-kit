# @duongdvh/gon-env

Local-first dotenv parser, diff, validation and gon-env CLI. Requires Node.js >= 22. See [gon-kit documentation](https://github.com/duongdvh/gon-kit) for installation, CLI options, API and security guidance.

```js
import { parseEnv, diffEnv } from '@duongdvh/gon-env';
console.log(diffEnv(parseEnv('PORT=8000'), parseEnv('PORT=\nHOST=')));
```
```bash
npx gon-env check --strict --json
```
MIT License.

