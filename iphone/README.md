# Sobra para iPhone

Usa a mesma app da raiz do repositório e junta funções do iPhone com o [Capacitor](https://capacitorjs.com).

| Ficheiro | Para que serve |
| --- | --- |
| `src/nativo.js` | Face ID, lembretes, partilha do CSV e cópia dos dados em ficheiro |
| `scripts/preparar.mjs` | Junta a app web e o `nativo.js` na pasta `www` |
| `ios/` | Projeto do Xcode: ícone, nome e permissões |
| `../codemagic.yaml` | Compila e envia para o TestFlight (precisa da conta Apple) |
| `../.github/workflows/iphone.yml` | Compila num simulador (não precisa da conta Apple) |

## Publicar uma versão de teste

1. Conta Apple Developer ativa.
2. Na App Store Connect, criar a app com o identificador `io.github.jobaptis.sobra`. Depois de criada, o identificador não se muda.
3. Na App Store Connect, em Utilizadores e acesso, criar uma chave de API e guardá-la no Codemagic com o nome `Sobra`. Nunca a colocar neste repositório.
4. No Codemagic, ligar este repositório e correr "iPhone para TestFlight".
5. Instalar a app TestFlight no iPhone e abrir a Sobra a partir daí.

## Preparar no computador

Precisa do Node 24 ou mais recente: `npm ci` e `npm run ios`.
