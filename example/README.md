# Municipal source catalog / Catálogo municipal / Catálogo municipal

## Português

Demonstração pequena, offline e sem dependências externas, escrita em JavaScript puro. O catálogo tem duas fontes **inteiramente fictícias**, cada uma em português, inglês e espanhol. Vila Exemplo e todos os textos, datas e links `example.org` são material ilustrativo, sem informação municipal oficial. Os links são referências de demonstração e não são acessados pelo programa.

Com Node.js 20 ou posterior, a partir da raiz deste projeto:

```sh
node example/search.mjs pt "biblioteca terça" 2027-01-01
node --test example/catalog.test.mjs
```

Não precisa instalar pacotes nem fazer build. `catalog.mjs` valida campos, idioma, datas, limites e duplicatas. `searchCatalog` busca todas as palavras informadas, ignorando acentos e caixa, no título/texto de um único idioma. Devolve o trecho original e sua referência/revisão/vigência, até dez resultados em ordem de ID. Zero resultados não comprova ausência de informação; uma coincidência não comprova resposta correta. Não há tradução automática, LLM, busca vetorial, autenticação ou backend.

A data é explícita e usa dias UTC: revisão até a data consultada, início inclusivo e fim exclusivo `[validFrom, validUntil)`; `null` declara fim não definido. Datas são filtros de metadados fictícios, não validação jurídica de vigência. Este validador aceita exclusivamente links `https://example.org/municipal-demo/`, para evitar misturar fontes reais por acidente.

**Estado:** seis testes passaram localmente e o CLI foi verificado nos três idiomas; veja [comandos e limites](../docs/VERIFICATION.md). Não é evidência de qualidade real, segurança em produção ou integração com prefeitura. Este exemplo está sob a licença [MIT](../LICENSE); isso não licencia o aplicativo HNS nem fontes externas. Para adaptar a fontes reais, primeiro defina licença/permissão, proveniência, processo de revisão, privacidade e validação com a instituição responsável.

## English

This is a small offline demonstration with no external dependencies. Both sources, their translations, municipality, dates and `example.org` links are **fictional**. No link is fetched. Use Node.js 20+ from the project root:

```sh
node example/search.mjs en "library Tuesday" 2027-01-01
node --test example/catalog.test.mjs
```

The validator checks closed metadata, bounds, duplicates, language and dates. Search requires every keyword in one language, ignoring case and accents; it returns original excerpts and dated references, not generated answers. Validity is start-inclusive/end-exclusive; `null` means no declared end. No semantic retrieval, translation, LLM, authentication or server is provided. Missing matches do not mean missing information, and matches are not proof of a correct answer.

**Status:** six local tests passed and the CLI was checked in all three languages; see [commands and limits](../docs/VERIFICATION.md). Production suitability and real retrieval quality are unverified. This example uses the [MIT license](../LICENSE); it does not license the HNS application or external sources. Real sources need provenance, reuse permission, review and privacy checks.

## Español

Demostración pequeña y offline, sin dependencias externas. Las dos fuentes, traducciones, municipio, fechas y enlaces `example.org` son **ficticios**. El programa no visita enlaces. Use Node.js 20+ desde la raíz:

```sh
node example/search.mjs es "biblioteca martes" 2027-01-01
node --test example/catalog.test.mjs
```

El validador comprueba metadatos cerrados, límites, duplicados, idioma y fechas. La búsqueda exige todas las palabras en un único idioma, sin distinguir mayúsculas ni acentos, y devuelve fragmentos originales con referencias y vigencia. El inicio es inclusivo y el final exclusivo; `null` indica final no definido. No incluye búsqueda semántica, traducción automática, LLM, autenticación ni servidor. La ausencia de coincidencias no prueba ausencia de información; una coincidencia no garantiza una respuesta correcta.

**Estado:** seis pruebas locales pasaron y el CLI se comprobó en los tres idiomas; consulta [comandos y límites](../docs/VERIFICATION.md). No se afirma aptitud para producción ni calidad real de búsqueda. Este ejemplo usa la licencia [MIT](../LICENSE); no licencia la aplicación HNS ni fuentes externas. Las fuentes reales requieren procedencia, permiso de reutilización, revisión y protección de datos.
