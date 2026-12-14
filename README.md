# HNS Open Solutions

**Human Needs & Solutions — The world has a voice. It is time to listen.**

[Português](docs/README.pt-BR.md) · English · [Español](docs/README.es.md)

Open, reusable tools for public-interest solutions. A solution developed for one community should help other communities, anywhere in the world.

This is the first public source repository of the HNS initiative. It starts small: an offline example of a municipal public-source catalog with validation and keyword search. It is an educational starting point, not the complete HNS/Bombinhas app or a production service.

## Try the first example

See [the example and its instructions](example/README.md). It uses fictional sources, requires no API key or paid service, and is designed to run directly with Node.js without a compilation step. The example is keyword retrieval with references, not an AI answer generator or a vector RAG system.

**Verification status:** six automated tests passed locally, and the CLI returned the expected fictional reference in Portuguese, English and Spanish. See [verification](docs/VERIFICATION.md) for commands and limits. This does not qualify the example for production.

## Open software, sustainable operation

Municipalities, public agencies, businesses and other supporters can fund development, implementation, support, maintenance and optional managed hosting. The intended HNS cloud offering pays for operating the service; it is not a prerequisite for using the software published here. That managed offering is a product direction, not a service launched by this repository.

People should be able to inspect, adapt, reuse and host published solutions independently. Useful improvements can flow back to a shared codebase. Access to a municipality's operational system or private data does not follow from access to its source code.

## Data boundary

Open source applies to the software and documentation released here. Personal information, private reports, account records, conversations, credentials and municipal tenant data are not published. Example data is fictional. Using any real dataset requires checking its provenance, license, privacy obligations and authorization separately.

The broader HNS application is developed separately. Its modules require their own review before public release; this repository does not claim that the full application or all of its dependencies are already open source.

## Participate

Read [CONTRIBUTING](CONTRIBUTING.md), [governance](GOVERNANCE.md), [security](SECURITY.md) and the [roadmap](ROADMAP.md). No contribution, sponsorship or partnership implies municipal endorsement, access to personal data or priority over privacy rights.

## License

Original software and documentation in this repository are under the [MIT License](LICENSE). This permissive license allows reuse and commercial use while requiring preservation of the license notice. It does not require downstream modifications to be published. That choice applies to this independent starter repository; it does not select a license for the entire HNS application. Third-party datasets and future components must identify their own terms.

Project: [HNS Tech](https://hnstech.org). License reference: [Open Source Initiative — MIT](https://opensource.org/license/mit).
