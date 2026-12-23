# Changelog

## [0.153.0](https://github.com/lithic-com/lithic-node/compare/v0.152.0...v0.153.0) (2026-12-23)


### Features

* **api:** add ACH_ORIGINATION_SUBMITTED event type to payment simulate action ([35fb7bc](https://github.com/lithic-com/lithic-node/commit/35fb7bce1addb72a611e5e32e4e51be02f3f9bf3))
* **api:** add create with PAN and retrieve with PAN endpoints to cards ([728a164](https://github.com/lithic-com/lithic-node/commit/728a164f50a506244e4b0860d88e0c36f482cd8f))
* **api:** add network and lithic report date filters and fields to network totals ([cae6c54](https://github.com/lithic-com/lithic-node/commit/cae6c5456541cd26c020caa6d37c26ac52dce54d))
* **api:** increase maximum page_size to 250 for event and event subscription list endpoints ([c4e649f](https://github.com/lithic-com/lithic-node/commit/c4e649fe75a1e26c363187f2bbad3da71caf61bf))


### Documentation

* **api:** clarify when accounts open after updating credit configuration on financial accounts ([dce0744](https://github.com/lithic-com/lithic-node/commit/dce07447ae43ba2dc21cb5eab18023f0f3569659))
* **api:** document 100-condition limit on conditional auth rule conditions ([aba82a3](https://github.com/lithic-com/lithic-node/commit/aba82a3452d0810a778a44073c4aaa2cd8bd1113))
* **api:** document 409 conflict responses for external payment create, release, and cancel ([88b7358](https://github.com/lithic-com/lithic-node/commit/88b7358265e6d226ed1dcedd1b3d4c0bd22ca120))
* **api:** note that scoped API keys do not receive pan or cvv from card endpoints ([3f577ae](https://github.com/lithic-com/lithic-node/commit/3f577ae3c7a6d451c010368275a8afa89522a914))

## [0.152.0](https://github.com/lithic-com/lithic-node/compare/v0.151.0...v0.152.0) (2026-12-16)


### Features

* **api:** add ACH_ORIGINATION_SUBMITTED event type to payment and financial transaction events ([3999b6e](https://github.com/lithic-com/lithic-node/commit/3999b6e74148b41fc6b9defd0c48461de53b7e5b))
* **api:** add ATM_DEPOSIT_MISSING reason to dispute intake claims ([cc17a67](https://github.com/lithic-com/lithic-node/commit/cc17a67deda89392d21ce94ba35355dc5d338a5e))
* **api:** add card type, card program family, and amount certainty attributes to auth rules ([dffd2c1](https://github.com/lithic-com/lithic-node/commit/dffd2c134066c779960e399c0eb6e341d0320e41))
* **api:** add card_tags filter to list auth rules endpoint ([14ea2b5](https://github.com/lithic-com/lithic-node/commit/14ea2b5864f477006e9604304b498f9354989486))
* **api:** add currency field to statement, loan tape, and installment plan responses ([9b2002e](https://github.com/lithic-com/lithic-node/commit/9b2002e11928b06b5f7e578035d6c39dead87928))
* **api:** add external interest earned event types to management operations ([8ee872f](https://github.com/lithic-com/lithic-node/commit/8ee872f02dccb54e76d71fc1e012715645471095))
* **api:** add FINAL_CHARGEBACK stage to dispute financial events for American Express disputes ([be2e927](https://github.com/lithic-com/lithic-node/commit/be2e927d3f89bdafb0c027d02714fee16e62cbe1))
* **api:** add new decline result values to transaction and transaction event result ([4d64d19](https://github.com/lithic-com/lithic-node/commit/4d64d192ffd37f8b00741ef5f4a14861d52c20d9))
* **api:** Remove deprecated verification_address from the account spec ([0025f28](https://github.com/lithic-com/lithic-node/commit/0025f28705adc7ed2f994bbad2beb440fcbe5844))


### Bug Fixes

* **api:** remove AVG and STDEV transaction amount attributes from auth rule conditions ([4f6dc1e](https://github.com/lithic-com/lithic-node/commit/4f6dc1e0fcdcc0fdab79f401a990787908cc6222))


### Documentation

* **api:** clarify transaction event detailed_results include the ASA failure on fallback declines ([c032a7f](https://github.com/lithic-com/lithic-node/commit/c032a7f69e4140b48347736de9e9810f560f198a))

## [0.151.0](https://github.com/lithic-com/lithic-node/compare/v0.150.0...v0.151.0) (2026-12-03)


### Features

* **api:** add ALLPOINT to network enums on settlement report and detail endpoints ([e08fdbe](https://github.com/lithic-com/lithic-node/commit/e08fdbec562a9791c29be08b61947c934ee2e9bc))
* **api:** add decision_made_by and new rule result values to card transaction events ([3f328bb](https://github.com/lithic-com/lithic-node/commit/3f328bbccc411072d774f0074d393a1d360ea4b6))
* **api:** add FINAL_CHARGEBACK type to settlement detail records for American Express ([f1a05f7](https://github.com/lithic-com/lithic-node/commit/f1a05f7c0117b82b01cc69eb31f5574e4ac3545c))
* **api:** add MONEYPASS and NYCE values to transaction and authorization network enums ([3c3d031](https://github.com/lithic-com/lithic-node/commit/3c3d031d5adf44432eac7d525ceb20b3dd1d46c1))
* **api:** Document UTC end-of-month card expiry cutoff ([6c158a6](https://github.com/lithic-com/lithic-node/commit/6c158a6680392e13566d794d1f94844e91142f95))
* **api:** Drop the Fraud Command requirement from IS_DOMESTIC in the hold adjustment guide ([#1543](https://github.com/lithic-com/lithic-node/issues/1543)) ([d9f8229](https://github.com/lithic-com/lithic-node/commit/d9f8229f4cc7c09a50398f4cb1b5639f9f48b7ff))
* **api:** Fix statement amount_due.amount description ([f2762ac](https://github.com/lithic-com/lithic-node/commit/f2762ac9ae872b55bb6be91ded7f610e8c5496fb))
* **api:** support Idempotency-Key header on requests and accept non-UUID keys up to 255 chars ([482001e](https://github.com/lithic-com/lithic-node/commit/482001eae9c3a5c625c8f65ccd81ce7086647691))


### Bug Fixes

* **api:** limit memo to 512 characters on hold and external payment requests ([5f5901b](https://github.com/lithic-com/lithic-node/commit/5f5901bee48fac5e2fb7da5df1a65bf7c0c26b5e))
* **api:** limit memo to 512 characters when creating or reversing management operations ([efaa8b0](https://github.com/lithic-com/lithic-node/commit/efaa8b00d072776ac0bbf8b88ef293003432dadc))
* **api:** remove ATM_DEPOSIT_MISSING from claim reason enum in claim webhook events ([445b003](https://github.com/lithic-com/lithic-node/commit/445b003ae86a405fabe463eb944525a27bbcd1fd))


### Documentation

* **api:** clarify auth rule draft version state and error cover dry run of typescript rules ([6cfa55a](https://github.com/lithic-com/lithic-node/commit/6cfa55a24ab23cd335c45eaa1734a63f42acb6f8))
* **api:** clarify when dispute claims can be submitted in outstanding_requirements description ([8f7bcdf](https://github.com/lithic-com/lithic-node/commit/8f7bcdfa2285354bdd7f1680f3800c0e30ccb04c))

## [0.150.0](https://github.com/lithic-com/lithic-node/compare/v0.149.0...v0.150.0) (2026-11-09)


### Features

* **api:** add installment plan adjustment amounts and is_adjustment flag to installment plans ([c68c7bf](https://github.com/lithic-com/lithic-node/commit/c68c7bf506bf3dd59127b680502bf9db7b1f4cae))
* **api:** add source, adjustment, and timestamp fields to installment plan statements ([8b5a45b](https://github.com/lithic-com/lithic-node/commit/8b5a45ba89f97a904e1951af7f617aa6196c0608))
* **api:** add AGENT_PAY tokenization channel and tfa_methods to tokenizations ([abd008d](https://github.com/lithic-com/lithic-node/commit/abd008dd0a0b35744d3c5dfe8624abcca0cd0387))
* **api:** add updated to 3DS authentications and created to backtests and challenge events ([fae6489](https://github.com/lithic-com/lithic-node/commit/fae64891a67cf26302410a3ba16292446ed5b9b5))
* **api:** support hold adjustment actions in conditional authorization auth rule parameters ([c22a8a3](https://github.com/lithic-com/lithic-node/commit/c22a8a34e5bbdbb462a9e653ef5591c293411f5e))


### Bug Fixes

* **api:** correct event_type on create management operation to creatable, non-reversal types ([a32b9b5](https://github.com/lithic-com/lithic-node/commit/a32b9b5c29197979f0b7d431ad4dac71728d6c64))
* **api:** remove incorrect defaults for daily and monthly spend limits on account update ([26882cb](https://github.com/lithic-com/lithic-node/commit/26882cb6447873302162f2fd53db6d6ba911aae8))


### Chores

* **ci:** Removing pre-release configuration ([#731](https://github.com/lithic-com/lithic-node/issues/731)) ([8435317](https://github.com/lithic-com/lithic-node/commit/8435317338bb63603b421988d2bef1b6aba77245))


### Documentation

* **api:** clarify that begin filters on list endpoints are inclusive (on or after) ([6ba0295](https://github.com/lithic-com/lithic-node/commit/6ba0295a8af74a72bb4756740a9f344353bba52b))
* **api:** note naics_code is required for KYB_BASIC account holder enrollment ([04fa858](https://github.com/lithic-com/lithic-node/commit/04fa8580cf1ea532671687a4871e5b3a91b6a506))

## [0.149.0](https://github.com/lithic-com/lithic-node/compare/v0.148.0...v0.149.0) (2026-10-28)


### Features

* **api:** add ALLPOINT to card transaction and authorization network enums ([60efa48](https://github.com/lithic-com/lithic-node/commit/60efa4807e423b40800cfc7a597ea0f281cda5d5))
* **api:** add financial_entity_id to transfer limits response items ([8a3b7b2](https://github.com/lithic-com/lithic-node/commit/8a3b7b2c83396ab47208e8d1b8d5cc6e15457681))
* **api:** add INSTANCE_TO_INSTANCE to book transfer type and financial event type enums ([6729807](https://github.com/lithic-com/lithic-node/commit/67298077f699fda8a005498856e549da6c1a850b))
* **api:** add intra-bank transaction category and intra_bank financial event types ([2e062ee](https://github.com/lithic-com/lithic-node/commit/2e062ee204ee89da38f93f8bc968955f35755a00))
* **api:** add page_size to financial transaction lists and date filters to funding events list ([382ab9c](https://github.com/lithic-com/lithic-node/commit/382ab9cdf40f2d1ce48fefa02d2dd10700dd3221))
* **api:** add reference_id field to claims for matching with the dashboard ([8e0630c](https://github.com/lithic-com/lithic-node/commit/8e0630c046da8e79e8227012e93c69e68c45d547))
* **api:** add unit_amount and total_amount to enhanced commercial data line items, deprecate amount ([eae1373](https://github.com/lithic-com/lithic-node/commit/eae1373ee0d971509c18d3b6a283e058aec23987))


### Bug Fixes

* **api:** correct status enum types on hold and card transaction models ([1684fe8](https://github.com/lithic-com/lithic-node/commit/1684fe860b5bab547ccf811054fe40f021818ba0))
* **api:** financial account balance last transaction tokens are nullable (breaks java/kotlin types) ([6b30767](https://github.com/lithic-com/lithic-node/commit/6b307677422d93fd6a065a1d44e255201477bf51))
* **api:** make tier_name, tier_rates, and penalty_rates nullable on account tier schedules ([7e46b91](https://github.com/lithic-com/lithic-node/commit/7e46b9183a8f3e48fb467f4b34a05bf17949de47))
* **api:** mark transaction pos field as nullable when no point of sale data is available ([04cc55c](https://github.com/lithic-com/lithic-node/commit/04cc55c9259a41853f7f2737f995f6fbc2130a62))


### Documentation

* **api:** clarify credit product can only be assigned once to pending financial accounts ([4e5936f](https://github.com/lithic-com/lithic-node/commit/4e5936f4af32f770f63a79f27b84f138bdc4cd08))

## [0.148.0](https://github.com/lithic-com/lithic-node/compare/v0.147.0...v0.148.0) (2026-10-13)


### ⚠ BREAKING CHANGES

* **api:** the CONDITIONAL_BLOCK rule type and the ConditionalBlockParameters model are removed. All rules are now CONDITIONAL_ACTION.
* **stlc:** the CONDITIONAL_BLOCK rule type and the ConditionalBlockParameters model are removed. All rules are now CONDITIONAL_ACTION.

### Features

* **api:** accept billing_currency and settlement_currency on transaction simulation endpoints ([ac60856](https://github.com/lithic-com/lithic-node/commit/ac608560f6232bb71edf19385bdd909ac5ef7a0c))
* **api:** add entities to auth rules and an endpoint to update a rule's entities incrementally ([9f90933](https://github.com/lithic-com/lithic-node/commit/9f90933ae027f5f47440385ce264fc713d4ebdb6))
* **api:** add installment plan statement endpoints to financial accounts ([b3bc5bd](https://github.com/lithic-com/lithic-node/commit/b3bc5bd50a698ccae887b78b73d15595881b6aba))
* **api:** add payment-only allocation breakdown to the loan tape ([9e402e2](https://github.com/lithic-com/lithic-node/commit/9e402e21075d8ccd8fea3eed1979610ff0813c65))
* **api:** add tags to card create and update parameters and card responses ([d769592](https://github.com/lithic-com/lithic-node/commit/d7695921b2700ab877dfaf2b05d206313823054d))
* **api:** add tags to the card object in auth stream access requests ([44c54c9](https://github.com/lithic-com/lithic-node/commit/44c54c943c2b49c1ca67dc871691e1d51efae64b))
* **api:** expose the full conditional attribute set for authorization rules ([74c483e](https://github.com/lithic-com/lithic-node/commit/74c483ed6ef433c1353e4118a8f05688e5d704f3))
* **api:** remove CONDITIONAL_BLOCK from authorization rules ([0fc09eb](https://github.com/lithic-com/lithic-node/commit/0fc09ebe8335b2b50d1c652cdca08d9fcbab844f))
* **api:** support international addresses and address2 for KYB_DELEGATED and KYC_EXEMPT workflows ([f5d24ea](https://github.com/lithic-com/lithic-node/commit/f5d24eafb65edbc1bb002ad3377a9d56039dcae5))


### Continuous Integration

* **stlc:** promote by ancestry and on push; seed release 0.148.0 ([#14](https://github.com/lithic-com/lithic-node/issues/14)) ([7665d64](https://github.com/lithic-com/lithic-node/commit/7665d6404bc3ee100ef78eb5522118c1fd9aebe9))

## 0.147.0 (2026-09-18)

Full Changelog: [v0.146.0...v0.147.0](https://github.com/lithic-com/lithic-node/compare/v0.146.0...v0.147.0)

### Features

* [CARDS-5174] Add reiusse/renew 409 error ([fa0ae4c](https://github.com/lithic-com/lithic-node/commit/fa0ae4c9d0d466dc66ee5fe7bc5bc3174db1d4e0))
* [TRE-14464] Update /retry payments endpoint to accept method ([ad8c6d4](https://github.com/lithic-com/lithic-node/commit/ad8c6d429b3868c9202c2ff7a0d00ae21376487b))
* [TRE-14524] Add Open to buy API spec ([e0bc361](https://github.com/lithic-com/lithic-node/commit/e0bc36190aaac85568d469b9dc0daa4f0b4cb8ee))
* Add missing blockchain/stablecoin endpoints to the spec ([6011012](https://github.com/lithic-com/lithic-node/commit/60110124c2d5033eef60f80a8a90b6f5fccae5fb))
* **api:** add card.pin_updated webhook event ([e174e1b](https://github.com/lithic-com/lithic-node/commit/e174e1b4fa580e4b93f4a91384a3a771a474506b))
* **api:** add EXTERNAL_STABLECOIN category and events to payments/account-activity/statements ([d89001c](https://github.com/lithic-com/lithic-node/commit/d89001c431cbfcb4a0be1e61a79299d8d6096794))
* **api:** add FEE/FEE_REVERSAL to line-items/management-operations/financial events ([c2550c8](https://github.com/lithic-com/lithic-node/commit/c2550c85089ea32157af9de5f31e3935db7c5681))
* **api:** add installmentPlans resource to financialAccounts ([778acc4](https://github.com/lithic-com/lithic-node/commit/778acc4e58811d933d45866ab9066004e85f65f9))
* **api:** add OTHER enum value to type field in auth_rules.v2 ([022c00b](https://github.com/lithic-com/lithic-node/commit/022c00bec0a58609473ce0a843f526f01382c064))
* **api:** add psd2_context field to threeDS.authentication response ([9872235](https://github.com/lithic-com/lithic-node/commit/9872235a163047bd300ed1222ec79e2fcc9a1fc1))
* **api:** add STABLECOIN_REVIEWED event type to payment simulate action ([d40e9cd](https://github.com/lithic-com/lithic-node/commit/d40e9cd20eb0a8d1547648cb3fdec27976d6c604))
* AUTH-3759: Add DECLINE_SCA_REQUIRED and SCA_REQUIRED enum entries ([bb3cc93](https://github.com/lithic-com/lithic-node/commit/bb3cc935769cfe3c0b69728d6d83ef7e802baa97))
* TRE-14349: add installment plan management operation event types ([67bb3d0](https://github.com/lithic-com/lithic-node/commit/67bb3d0ae9522b3f4b76df53fbf43961f5bb874e))
* TRE-14429: Document the stablecoin payments endpoint ([1f241df](https://github.com/lithic-com/lithic-node/commit/1f241df9bbd3b4c5c31521f07f3ccb52f06b8640))


### Documentation

* **mcp:** document code execution modes and the local code runner ([7623f85](https://github.com/lithic-com/lithic-node/commit/7623f85c394e10f26f44b377a730d33edb9ea4c8))

## 0.146.0 (2026-08-31)

Full Changelog: [v0.145.0...v0.146.0](https://github.com/lithic-com/lithic-node/compare/v0.145.0...v0.146.0)

### Features

* **api:** add blockchain_addresses field to financial account responses ([4194b81](https://github.com/lithic-com/lithic-node/commit/4194b81f3cdcd7f58faa97b42884c79b86920390))
* **api:** add blockchain_recipients resource with create method ([67a3827](https://github.com/lithic-com/lithic-node/commit/67a3827c8cfe4f618593da7e002956c4b1e73fc9))
* **api:** add claim_token param/field and WRITE_OFF_REVERSED enum to disputesV2 ([fe4d256](https://github.com/lithic-com/lithic-node/commit/fe4d256c07f72241ae60acd99426e79fc78e3544))
* **api:** Add limit_cash_amount and limit_cash_count to VelocityLimit template ([cde6d09](https://github.com/lithic-com/lithic-node/commit/cde6d09649b94b094eb269247eff71246ee4d75d))
* **api:** add PROGRAM scope to auth rule actions, entity types to cases ([3a236e3](https://github.com/lithic-com/lithic-node/commit/3a236e32c9472ad5c63ed5575b34ea3019096549))
* **api:** add reassignAccount method to cards ([e1ec8ca](https://github.com/lithic-com/lithic-node/commit/e1ec8ca6414a40fbdaf7a2bebc52cd732340a352))
* **api:** add stablecoin inbound/outbound payment types ([9cf3394](https://github.com/lithic-com/lithic-node/commit/9cf3394169e2eca847c91aad010fc89938069e3c))
* **api:** add stablecoin lifecycle enum values to line items/payments/financial events ([ccda791](https://github.com/lithic-com/lithic-node/commit/ccda7914b31a68bf500bfe5552be23ec47077d38))
* **api:** add STABLECOIN payment method and attributes to payments ([4296eb4](https://github.com/lithic-com/lithic-node/commit/4296eb4ce0357acb8dd6cfa53956699abf1b7f9f))
* **api:** add STABLECOIN payment method, nullable method_attributes to payments ([f80554d](https://github.com/lithic-com/lithic-node/commit/f80554dd99299edb60d123eadd478aecf934b78c))
* **api:** add STABLECOIN payment type to payments ([a55164c](https://github.com/lithic-com/lithic-node/commit/a55164c2281183f8b3c99ae2c1114ab7bc7d104c))
* Make blockchain recipient account_token nullable ([99bca3e](https://github.com/lithic-com/lithic-node/commit/99bca3e865f4214f26e299db15579fcf2d66a738))
* Remove stablecoin transfer type ([062881c](https://github.com/lithic-com/lithic-node/commit/062881c243e2ca3208033386f18ad363c8730353))


### Bug Fixes

* **types:** rename event data types and remove type discriminators in disputes-v2 ([e4544e9](https://github.com/lithic-com/lithic-node/commit/e4544e908a83afac4e5ede3dedd81f13f6ba366d))


### Chores

* **internal:** allow the mock server port to be set with STAINLESS_MOCK_PORT ([142cc32](https://github.com/lithic-com/lithic-node/commit/142cc3247111fefda98745a12de17b3fe1b62efa))
* **internal:** codegen related update ([0c3e1dc](https://github.com/lithic-com/lithic-node/commit/0c3e1dccbee1e2e84b0284751f5a6b2c90d2f89d))


### Documentation

* **api:** clarify CVV field descriptions for AMEX cards ([a636964](https://github.com/lithic-com/lithic-node/commit/a63696438e8968a9966b045ac49e2bff37ea45d7))
* **api:** clarify parameter requirements for cards.provision ([36bb385](https://github.com/lithic-com/lithic-node/commit/36bb385df19c6ea5e0a371017f94d9033145d257))

## 0.145.0 (2026-07-30)

Full Changelog: [v0.144.0...v0.145.0](https://github.com/lithic-com/lithic-node/compare/v0.144.0...v0.145.0)

### Features

* **api:** add disposition_reasons to queues, change resolution to string in cases ([9c65c76](https://github.com/lithic-com/lithic-node/commit/9c65c76d0ef943edf94cf62f457a5335604012cb))
* **api:** add embed.session_generated and embed.viewed webhook event types ([11b01a3](https://github.com/lithic-com/lithic-node/commit/11b01a39d4e6d861ec9d344c307bd93217a0e2ce))
* **api:** add PAYMENT enum value to category in book-transfers ([5336e09](https://github.com/lithic-com/lithic-node/commit/5336e09f4a90efeb39a9f8491fe1a82be988efd1))
* **api:** add program transfer types to account-activity/book-transfers/payments/statements ([d155fa9](https://github.com/lithic-com/lithic-node/commit/d155fa9be4a7651f4b78eded6f4767605404ff47))
* **api:** add RECIPIENT_NAME attribute to auth_rules v2 ACH conditions ([8e4fabf](https://github.com/lithic-com/lithic-node/commit/8e4fabf684652eef7aceafa5c596789d847f7a67))
* **api:** add recipient_name field to payments ACH method attributes ([bef9676](https://github.com/lithic-com/lithic-node/commit/bef9676f9671813de6635b6dc4c8034fa6b8649a))
* **api:** add REVERSED status value to payments list method ([90fff93](https://github.com/lithic-com/lithic-node/commit/90fff936c58e73762751dc3748124a399fdff53e))
* **api:** add stablecoin category and events to account-activity/payments/line-items ([ccf6dd6](https://github.com/lithic-com/lithic-node/commit/ccf6dd626e4ba0c02774dfcea004a0e7885a87b4))
* **stlc:** configurable CI runner and private-production-repo support in workflow templates ([82e45d9](https://github.com/lithic-com/lithic-node/commit/82e45d9b890c8137b8bb6847a4728730b10d359f))


### Bug Fixes

* **ci:** bump @arethetypeswrong/cli to ^0.18.0 and run CI workflows on Node 24 ([26e94a9](https://github.com/lithic-com/lithic-node/commit/26e94a90083a853ff7ff5ec8ae0f45ef05e8ed20))
* **types:** make comment, created_at, fraud_type, updated_at nullable in fraud transactions ([942f058](https://github.com/lithic-com/lithic-node/commit/942f0586ac274cebbe2a1e7f8ae194d1e42aa16f))


### Chores

* **internal:** codegen related update ([37e6a52](https://github.com/lithic-com/lithic-node/commit/37e6a52f3ed2e184da527a3a34b438819d26b43b))


### Documentation

* **api:** clarify last_transaction_event_token parameter in balances.list ([e58facc](https://github.com/lithic-com/lithic-node/commit/e58facc09ecf8111c2339deb9d9dcc6e243d9084))
* **api:** expand dispute event descriptions in events resource ([6f33a7e](https://github.com/lithic-com/lithic-node/commit/6f33a7eac9ba69995d7cfdd4edba0e9844e0a2ec))
* **api:** update category parameter description in externalPayments.list ([ffeabcb](https://github.com/lithic-com/lithic-node/commit/ffeabcba30c154d65bcf9c2fb3f74d8c90acd3cd))
* **api:** update max duration in auth-rules v2 trailing window ([5185f3d](https://github.com/lithic-com/lithic-node/commit/5185f3dc6140363506626d135091e0a337f6ea79))
* **api:** update simulate_clearing method documentation in transactions ([ce3f22c](https://github.com/lithic-com/lithic-node/commit/ce3f22c7e0a90684772cd4c82c361763c9fcc063))

## 0.144.0 (2026-06-29)

Full Changelog: [v0.143.0...v0.144.0](https://github.com/lithic-com/lithic-node/compare/v0.143.0...v0.144.0)

### Features

* **api:** add category discriminator and payment fields to case transactions ([c9a95d6](https://github.com/lithic-com/lithic-node/commit/c9a95d61c333d322c161adec65b150ba2e642f2c))


### Documentation

* **api:** update cash_amount field description in card authorizations ([44ba106](https://github.com/lithic-com/lithic-node/commit/44ba1065817708a268b35164b90b83b5d577a223))

## 0.143.0 (2026-06-23)

Full Changelog: [v0.142.0...v0.143.0](https://github.com/lithic-com/lithic-node/compare/v0.142.0...v0.143.0)

### Features

* **api:** add claim and claim_document webhook events ([0fa2723](https://github.com/lithic-com/lithic-node/commit/0fa2723a5ee4fe9dece58a2b43bb65a6b6b04958))
* **api:** add external bank/payment velocity/decline history features to auth_rules.v2 ([36a5b96](https://github.com/lithic-com/lithic-node/commit/36a5b96edf49100892ca36d6dc3931eba1c99603))

## 0.142.0 (2026-06-22)

Full Changelog: [v0.141.0...v0.142.0](https://github.com/lithic-com/lithic-node/compare/v0.141.0...v0.142.0)

### Features

* **api:** add ACH payment update support to auth_rules v2 ([de080ce](https://github.com/lithic-com/lithic-node/commit/de080ce7c0d196f5e338ed45241730a7a18606c1))
* **api:** add ACH_EVENT_TYPE attribute to auth rules v2 conditional parameters ([6f32c28](https://github.com/lithic-com/lithic-node/commit/6f32c287533ea0238cd2564179f96b7eee218ab5))

## 0.141.0 (2026-06-16)

Full Changelog: [v0.140.0...v0.141.0](https://github.com/lithic-com/lithic-node/compare/v0.140.0...v0.141.0)

### Features

* **api:** add CARD_TRANSACTION feature type to auth rules ([b0a0853](https://github.com/lithic-com/lithic-node/commit/b0a08535053d12a9ccfbdb087ca70877e180aee8))
* **api:** add condition attributes and parameters to auth rules v2 ([7723499](https://github.com/lithic-com/lithic-node/commit/7723499e44b8191fa1b0b1738baac2b474e8e9c4))
* **api:** Add created field and make completed_at nullable in latest_challenge ([a346991](https://github.com/lithic-com/lithic-node/commit/a346991c4221e91a0ca9745c8d16af4ed4c5cbd4))
* **api:** add day_of_period field to loan tapes response ([68b8a9d](https://github.com/lithic-com/lithic-node/commit/68b8a9d3d1d1cd18d8adeb50546a5e805e6c05b4))
* **api:** add hold adjustment action option to auth_rules.v2 ([a5646fa](https://github.com/lithic-com/lithic-node/commit/a5646face60183e7d600d5004d0e202b69152d00))
* **api:** add name_validation field to card authorizations ([648f48a](https://github.com/lithic-com/lithic-node/commit/648f48aedafe4f636947ec86e70b5d1ab0e37426))
* **api:** add route method to transactions ([543639a](https://github.com/lithic-com/lithic-node/commit/543639ac51ca316a0c2d5f23331dbbea1153aa82))
* **api:** add tags field to payment responses ([527bd29](https://github.com/lithic-com/lithic-node/commit/527bd292b5baf8f564ba84abf27d40dd4227a937))
* **api:** add transactionMonitoring resource with cases/queues/comments/files endpoints ([a156e4d](https://github.com/lithic-com/lithic-node/commit/a156e4d97d05084c8eefbb31da50a17a4e119bef))


### Bug Fixes

* **client:** send content-type header for requests with an omitted optional body ([7d5d03d](https://github.com/lithic-com/lithic-node/commit/7d5d03d08f8d686740cdda7888a14efcadc4f565))
* **mcp:** use `pure-lockfile` when building mcp server ([52fcdae](https://github.com/lithic-com/lithic-node/commit/52fcdae2df3264e79c2a9550630f2cca1f3c563b))


### Documentation

* **api:** update support contact from email to URL ([6d084ee](https://github.com/lithic-com/lithic-node/commit/6d084ee96a3684fcb9bb70d08a5574193fa906ce))

## 0.140.0 (2026-05-26)

Full Changelog: [v0.139.0...v0.140.0](https://github.com/lithic-com/lithic-node/compare/v0.139.0...v0.140.0)

### Features

* **api:** add card_authorization.challenge webhook event ([aa5e447](https://github.com/lithic-com/lithic-node/commit/aa5e44751b46b22055da3691529cae688f6d6ce5))
* **api:** add INVALID_PAN decline reason to tokenizations ([f0eb327](https://github.com/lithic-com/lithic-node/commit/f0eb327cd86e7c7e30a638c21730ae8b66702462))
* **api:** add method field, DECLINED status, OUT_OF_BAND support to card authorization challenges ([79c9536](https://github.com/lithic-com/lithic-node/commit/79c953636648586dfb86bec7af468ae36ca52a51))
* **api:** add pause method to external_bank_accounts ([5f3dea5](https://github.com/lithic-com/lithic-node/commit/5f3dea57b07b6262adf87eb6e216e98f21b0cabf))
* **api:** Add schemas for authorization adjustment rules ([d439bf0](https://github.com/lithic-com/lithic-node/commit/d439bf0501982f64dfcd3419e75397f2f7b0e6d3))


### Bug Fixes

* **api:** Change conditional value numeric type from integer to number ([6e86c29](https://github.com/lithic-com/lithic-node/commit/6e86c2959478dae721d835a3816b7cc599927131))
* **types:** add null to parent_company, external_id, naics_code in account-holders ([4ef1a13](https://github.com/lithic-com/lithic-node/commit/4ef1a1308569bd8f1e6edb24ea7bb2a403a0edf6))
* **typescript:** upgrade tsc-multi so that it works with Node 26 ([560e785](https://github.com/lithic-com/lithic-node/commit/560e785352d9abad5a580d4645330c77c23dad75))
* **types:** expand enums and add nullability across balance/statement/report types ([cfdea1a](https://github.com/lithic-com/lithic-node/commit/cfdea1a9a1766656214a5ac8ed3e50ef50a497df))
* **types:** make cardholder_currency nullable in CardProgram ([4367c8f](https://github.com/lithic-com/lithic-node/commit/4367c8f57b78dde57ce1524795629bd25584c111))


### Chores

* **tests:** remove redundant File import ([71e2edc](https://github.com/lithic-com/lithic-node/commit/71e2edcacfb63a0ecfb12ad7a953caffc1dd891c))


### Documentation

* **api:** clarify ACCOUNT_AGE attribute in auth rules v2 ([a492725](https://github.com/lithic-com/lithic-node/commit/a492725ac836e570ede0091904b38040d0b44446))

## 0.139.0 (2026-05-08)

Full Changelog: [v0.138.0...v0.139.0](https://github.com/lithic-com/lithic-node/compare/v0.138.0...v0.139.0)

### Features

* **api:** add retrieveSignals methods to accounts and cards ([e5f850d](https://github.com/lithic-com/lithic-node/commit/e5f850d44eb9df6a5015f337954c287a294b7324))
* **api:** add unit param and travel attributes to auth rules v2 conditions ([306ba11](https://github.com/lithic-com/lithic-node/commit/306ba11dc0e555f7d76c90eed21bd83a1e691458))


### Chores

* redact api-key headers in debug logs ([071bf9f](https://github.com/lithic-com/lithic-node/commit/071bf9fead1e4fd83819ccad85e1cffb6145ab03))

## 0.138.0 (2026-05-06)

Full Changelog: [v0.137.0...v0.138.0](https://github.com/lithic-com/lithic-node/compare/v0.137.0...v0.138.0)

### Features

* **api:** add AMEX to network enum in settlement reports ([d0f5362](https://github.com/lithic-com/lithic-node/commit/d0f5362f7bc061d07058f1fd39cd5f843615ed7a))
* **api:** add CARD_TRANSACTION_UPDATE support to auth rules v2 ([63b51b8](https://github.com/lithic-com/lithic-node/commit/63b51b81215e634bbfe0ec4e75155fa0f200e8f5))
* **api:** add IS_NEW_MERCHANT metric to auth rules v2 ([f2b26de](https://github.com/lithic-com/lithic-node/commit/f2b26de0a41a087240c9214c2dc433f9a0cd85e4))
* support setting headers via env ([2406cf7](https://github.com/lithic-com/lithic-node/commit/2406cf738dafa08c8c0e09a833c25b079c3c4887))
* Update card expiration from 6 years to 5 years ([7031267](https://github.com/lithic-com/lithic-node/commit/7031267707c21414d050657426d5a0dcdfe7318e))


### Bug Fixes

* **types:** make fields nullable in account-holders, accounts, and cards ([c5475ef](https://github.com/lithic-com/lithic-node/commit/c5475ef1525294e6a50e47637e3479ae5b4c6866))


### Chores

* avoid formatting file that gets changed during releases ([062a350](https://github.com/lithic-com/lithic-node/commit/062a350217e39bf8b054c4bdfb3054cbfa7137ac))
* **format:** run eslint and prettier separately ([10aa40f](https://github.com/lithic-com/lithic-node/commit/10aa40fd72fd0933d2bc331dfbec23ce97b6c62f))
* **formatter:** run prettier and eslint separately ([d78245b](https://github.com/lithic-com/lithic-node/commit/d78245b7aad796549148adcf228d0077233d0419))
* **internal:** codegen related update ([17f1170](https://github.com/lithic-com/lithic-node/commit/17f1170f306b327ae2766e6f55d0fa64cc9f7b62))
* **internal:** codegen related update ([c38ad4c](https://github.com/lithic-com/lithic-node/commit/c38ad4c69e7bdaefbc8f6288b29206ec5157650a))
* **internal:** more robust bootstrap script ([eb0bf7c](https://github.com/lithic-com/lithic-node/commit/eb0bf7c3e099e87bca8f2997d582fdb10a2b796c))
* **internal:** update docs ordering ([bb95c1f](https://github.com/lithic-com/lithic-node/commit/bb95c1f529a85c3e04eab6783b1f7301e6085670))
* restructure docs search code ([f64d754](https://github.com/lithic-com/lithic-node/commit/f64d75431f41bef55ed246bf3da3d8a1183fd327))


### Documentation

* **api:** improve SettlementDetail event_tokens and transaction_token descriptions ([4d4db79](https://github.com/lithic-com/lithic-node/commit/4d4db79662318ed08590ff8ab40e1f6d7ab0a8be))
* clarify forwards compat behavior ([6d4c205](https://github.com/lithic-com/lithic-node/commit/6d4c205c664de06157fe7f8db7ed04fdab8625b2))
* update http mcp docs ([e4ee6ee](https://github.com/lithic-com/lithic-node/commit/e4ee6ee7992ebca94156456cc8fc1e1dd904373c))
* update logging docs ([0121676](https://github.com/lithic-com/lithic-node/commit/0121676332dd550c327a397f91b61aa7f7aff875))
* update with proxy auth info ([ec4f6ca](https://github.com/lithic-com/lithic-node/commit/ec4f6ca8dfaefc3fe230109d3a09fdb53c1a3812))

## 0.137.0 (2026-04-20)

Full Changelog: [v0.136.0...v0.137.0](https://github.com/lithic-com/lithic-node/compare/v0.136.0...v0.137.0)

### Features

* **api:** Add card/account/business account signals endpoints and behavioral rule attributes ([77e743c](https://github.com/lithic-com/lithic-node/commit/77e743c03583f477bd43aa1d600dd563912b53c4))
* **api:** add CardAuthorizationChallengeResponseWebhookEvent to webhooks ([2e285c4](https://github.com/lithic-com/lithic-node/commit/2e285c4208849bab60afbc0036b5efdff77d6904))
* **api:** add setVerificationMethod to externalBankAccounts ([fd9c676](https://github.com/lithic-com/lithic-node/commit/fd9c6762fc46e5da4e751e5d84a199356a374348))

## 0.136.0 (2026-04-13)

Full Changelog: [v0.135.0...v0.136.0](https://github.com/lithic-com/lithic-node/compare/v0.135.0...v0.136.0)

### Features

* **api:** add decline count attributes to auth-rules v2 ([d004ede](https://github.com/lithic-com/lithic-node/commit/d004ede97fda3a5840c8843a648fe5a3977d2d30))
* **api:** add DELINQUENT status value to financial accounts update params ([e40c1d9](https://github.com/lithic-com/lithic-node/commit/e40c1d908a6ca40e983df773bed1797dc894382e))
* **api:** add INTERCHANGE, CHARGEBACK, PROVISIONAL_CREDIT_ACCOUNT to financial account type ([847706f](https://github.com/lithic-com/lithic-node/commit/847706f1adb413adcce81f7d1728109b699a6113))
* **api:** add override_company_name parameter to payments ACH ([954b27e](https://github.com/lithic-com/lithic-node/commit/954b27e3fb8dd7b8c55ea57b42d878094efbe3d8))
* **api:** add statement_totals field to Statement response ([e3813f7](https://github.com/lithic-com/lithic-node/commit/e3813f70cf8e408de65ec058a39b137cd74c2dfe))
* **api:** add transaction_token field to auth rules v2 backtest and report responses ([20eedcc](https://github.com/lithic-com/lithic-node/commit/20eedccaeb35b01d243e136793834dec5b65dcb6))
* **api:** add transaction_token field to auth rules v2 results response ([0f61795](https://github.com/lithic-com/lithic-node/commit/0f617957b0bd7b3ca6f75217b05ba4b3ff426ce3))
* **types:** [breaking] remove deprecated fields from auth_rules v2 ReportStats ([3e9c80b](https://github.com/lithic-com/lithic-node/commit/3e9c80b8d44b870d024f8fa4d970fc59aed53d81))


### Bug Fixes

* **internal:** gitignore generated `oidc` dir ([08c0b61](https://github.com/lithic-com/lithic-node/commit/08c0b61957f3be0c9c52196cf5af017b136d64ee))
* **types:** make credit_product_token optional in Statement ([17b829f](https://github.com/lithic-com/lithic-node/commit/17b829f64b633e5756eb186c390f19b4aabbb2db))
* **types:** make fields required, remove hostname in card authorization approval webhook ([019491a](https://github.com/lithic-com/lithic-node/commit/019491ab1d75a48c2217a6979ac15484944dce6a))
* **types:** remove INTERCHANGE/CHARGEBACK from FinancialAccount types ([d66715a](https://github.com/lithic-com/lithic-node/commit/d66715a88c2f6357b8fba7453d95970de855f277))


### Chores

* **ci:** escape input path in publish-npm workflow ([699d85e](https://github.com/lithic-com/lithic-node/commit/699d85e576bdb3d6c25f868c5b6bba2e3772598b))
* **ci:** skip lint on metadata-only changes ([10dfba6](https://github.com/lithic-com/lithic-node/commit/10dfba6a8f96b1df7d76885f0a762f50b2ada322))
* **internal:** codegen related update ([b35ca0b](https://github.com/lithic-com/lithic-node/commit/b35ca0bfac887f26f1639d750f3a3fc0388c8d4d))
* **internal:** codegen related update ([b84877d](https://github.com/lithic-com/lithic-node/commit/b84877d5e9f041aee204663c7d57db835d29a3b7))
* **internal:** codegen related update ([827a434](https://github.com/lithic-com/lithic-node/commit/827a4344ef5a4e6a47a58564a69373d1135dedcf))
* **internal:** fix MCP docker image builds in yarn projects ([cd92ad7](https://github.com/lithic-com/lithic-node/commit/cd92ad7fd5d497ae09f9c90fb26171053f89a903))
* **internal:** fix MCP server import ordering ([7c9afea](https://github.com/lithic-com/lithic-node/commit/7c9afea91945d7e2d6a1d0586f26b28b5fdec82e))
* **internal:** improve local docs search for MCP servers ([f3658af](https://github.com/lithic-com/lithic-node/commit/f3658af5dfea2fa5b42c9471054945481153ef99))
* **internal:** improve local docs search for MCP servers ([231f6a0](https://github.com/lithic-com/lithic-node/commit/231f6a037beea43f90512f3eb6bee560a0233a45))
* **internal:** show error causes in MCP servers when running in local mode ([8f2eb65](https://github.com/lithic-com/lithic-node/commit/8f2eb65211100b293806548b520f5128b84ccf65))
* **internal:** support custom-instructions-path flag in MCP servers ([21854f4](https://github.com/lithic-com/lithic-node/commit/21854f4bfde44d17f4f22a0f25913f7e91d87c21))
* **internal:** support local docs search in MCP servers ([c7f9b6a](https://github.com/lithic-com/lithic-node/commit/c7f9b6a3ef5ebd16763c7f17b9c93b407e32a4b2))
* **internal:** support type annotations when running MCP in local execution mode ([4f94af4](https://github.com/lithic-com/lithic-node/commit/4f94af4683c5c6116e230e95388685066063483b))
* **internal:** use link instead of file in MCP server package.json files ([9c8e9af](https://github.com/lithic-com/lithic-node/commit/9c8e9af13c7acbda7f78121bd6097e8d0665e1e5))
* **mcp-server:** add support for session id, forward client info ([9f3f1cb](https://github.com/lithic-com/lithic-node/commit/9f3f1cbbb34756d4d92ef000e9554a7580a775d8))
* **mcp-server:** increase local docs search result count from 5 to 10 ([b95dd60](https://github.com/lithic-com/lithic-node/commit/b95dd6002ff69d5cc2b19a95c0b863572ad48480))
* **mcp-server:** log client info ([2e1174a](https://github.com/lithic-com/lithic-node/commit/2e1174ac9aa88945719d45758ea713ebc5c8eaa8))


### Documentation

* **api:** clarify nature_of_business and qr_code_url field constraints ([c36c997](https://github.com/lithic-com/lithic-node/commit/c36c99779ede1d40967ed1763e5124e2f38c3db1))
* improve examples ([5a40af5](https://github.com/lithic-com/lithic-node/commit/5a40af54023b5d717dbfce50088591f1246d88e9))
* update examples ([4f9b19d](https://github.com/lithic-com/lithic-node/commit/4f9b19ded173c5e63fbde1c5228c621dff77dc64))

## 0.135.0 (2026-03-23)

Full Changelog: [v0.134.0...v0.135.0](https://github.com/lithic-com/lithic-node/compare/v0.134.0...v0.135.0)

### Features

* **api:** add card_age/account_age attributes to auth rules v2 ([37971d6](https://github.com/lithic-com/lithic-node/commit/37971d6f89e503b4e7cdc0425ac7ae3c2ebf80c4))
* **api:** add override_company_name parameter to external payments create ([868f064](https://github.com/lithic-com/lithic-node/commit/868f064eec2ebc0a5aaa1d22ee6aae5b860b9219))
* **api:** add service location fields to auth rules v2 and merchant models ([c364f7b](https://github.com/lithic-com/lithic-node/commit/c364f7b5924ee351a1a30f65bd79abfec12848d2))


### Chores

* **internal:** fix MCP server TS errors that occur with required client options ([42fb3a8](https://github.com/lithic-com/lithic-node/commit/42fb3a8cd1fb71ab45617036d96a70e57cf1a7af))
* **internal:** switch from steady to prism for mock server ([90699a3](https://github.com/lithic-com/lithic-node/commit/90699a32f04947398a9ca20308a477a88cf589c9))
* **internal:** update gitignore ([b49bfc6](https://github.com/lithic-com/lithic-node/commit/b49bfc659568b0a11a097def35e053985144d386))
* **tests:** bump steady to v0.19.4 ([9491eb7](https://github.com/lithic-com/lithic-node/commit/9491eb75d9b0618688f2dc66fb4d2930c959ad51))
* **tests:** bump steady to v0.19.5 ([37b04df](https://github.com/lithic-com/lithic-node/commit/37b04dfd4ac5ef9fee33d19cfb396cd8dbccc1d4))
* **tests:** bump steady to v0.19.6 ([f9125f0](https://github.com/lithic-com/lithic-node/commit/f9125f0c12d7b6d66c6ebb50a2f5f1ab96cfe70a))


### Documentation

* **api:** update nature_of_business and qr_code_url field descriptions ([3f262d6](https://github.com/lithic-com/lithic-node/commit/3f262d6318c01ab2c1535387bd8bc98361c615bb))


### Refactors

* **tests:** switch from prism to steady ([5d648e0](https://github.com/lithic-com/lithic-node/commit/5d648e0e62eb55e2c27e252d120054ec3878e37e))

## 0.134.0 (2026-03-17)

Full Changelog: [v0.133.0...v0.134.0](https://github.com/lithic-com/lithic-node/compare/v0.133.0...v0.134.0)

### Features

* **api:** add remittance_information field to Payment ([133fe04](https://github.com/lithic-com/lithic-node/commit/133fe04e55a65208567a8056a96f8c5c91a641d1))


### Bug Fixes

* **types:** make address/dob/email/government_id optional in account-holders ([0966648](https://github.com/lithic-com/lithic-node/commit/0966648a478b19bff02dd8ee63cfa53f8db2454b))


### Chores

* **internal:** support x-stainless-mcp-client-permissions headers in MCP servers ([f5266e6](https://github.com/lithic-com/lithic-node/commit/f5266e6e139b91a9899b11f700c8ac0ca69b8d70))
* **internal:** switch npm publishing from token authentication to OIDC ([2831ff1](https://github.com/lithic-com/lithic-node/commit/2831ff1d00c616a9ddac7bf9ea24ebc05cdd367b))
* **internal:** tweak CI branches ([cb5acc3](https://github.com/lithic-com/lithic-node/commit/cb5acc3a9fe4ac157eb4876aab37345c39600e70))


### Documentation

* **api:** update supported file types in account holder document uploads ([dd26f0e](https://github.com/lithic-com/lithic-node/commit/dd26f0e7be9459b45b37fb3795c0522a6f1a81fc))

## 0.133.0 (2026-03-16)

Full Changelog: [v0.132.1...v0.133.0](https://github.com/lithic-com/lithic-node/compare/v0.132.1...v0.133.0)

### Features

* **api:** add ACH_RECEIPT_RELEASED_EARLY event type to payments ([0bb4d95](https://github.com/lithic-com/lithic-node/commit/0bb4d953f34885a6803e4abfbee90d2839886f81))
* **api:** add excluded_account_tokens to auth rules v2 ([30cfe26](https://github.com/lithic-com/lithic-node/commit/30cfe260a66896cab48aeb4f5c7abd884704dfce))
* **api:** add mcp-server package, CI/CD workflows, build scripts, update README ([d942481](https://github.com/lithic-com/lithic-node/commit/d942481202af958f1a60a6584bec8803927b9a63))
* **api:** add penalty_rates field to interest tier schedule ([aa412d0](https://github.com/lithic-com/lithic-node/commit/aa412d01a8256c187bf23275a5fb1a017793539e))
* **api:** add versions field to auth rules v2 report response ([aa20bdb](https://github.com/lithic-com/lithic-node/commit/aa20bdbca0982173e9dff5f9fa56a5cc9162bdbb))
* **api:** add WIRE category/events, remove remittance_information from payments ([8808ca2](https://github.com/lithic-com/lithic-node/commit/8808ca292e45a4a6e0479e8bfff9122fb58634b6))


### Bug Fixes

* **api:** [breaking] unify webhook schemas for digital_wallet.tokenization_approval_request webhooks ([4166fbc](https://github.com/lithic-com/lithic-node/commit/4166fbc084b226872d7418c5d086fc7a156f6797))
* **types:** make start/end required, remove auth_rule_token from backtests ([f61f218](https://github.com/lithic-com/lithic-node/commit/f61f21812b7ea528969ac97ceb0e3bbb72570e3c))


### Chores

* **internal:** regenerate SDK with no functional changes ([1c21ea8](https://github.com/lithic-com/lithic-node/commit/1c21ea83d2d4e770561b18419da2f320a9cb6d69))


### Documentation

* **api:** update disputes terminology to chargeback request ([2128851](https://github.com/lithic-com/lithic-node/commit/2128851ca772d5405e62ca4ede55a942b976cf3e))

## 0.132.1 (2026-03-10)

Full Changelog: [v0.132.0...v0.132.1](https://github.com/lithic-com/lithic-node/compare/v0.132.0...v0.132.1)

### Features

* **api:** Add event_subtype to statement line items ([82db0f8](https://github.com/lithic-com/lithic-node/commit/82db0f8a69ac22f76e969e4b823edf0bdf6b7902))
* **api:** add loan_tape_date field to statement line items ([a3995b6](https://github.com/lithic-com/lithic-node/commit/a3995b63bb7e002ff75d394a46f0019016a835ba))


### Chores

* **ci:** updating publishing method ([02b0749](https://github.com/lithic-com/lithic-node/commit/02b0749de158843219bf095b34a5b5b1adb14a7d))

## 0.132.0 (2026-03-10)

Full Changelog: [v0.131.0...v0.132.0](https://github.com/lithic-com/lithic-node/compare/v0.131.0...v0.132.0)

### Features

* **api:** add EARLY_DIRECT_DEPOSIT_FLOAT type to financial accounts ([20f0c4c](https://github.com/lithic-com/lithic-node/commit/20f0c4c6c467249ddea477e0bf4f5da955e48f4b))
* **api:** add typescript rule type, draft state tracking to auth_rules v2 ([8f4eabb](https://github.com/lithic-com/lithic-node/commit/8f4eabbe9bf4783e2fb8d118ca8c37e84f7d8195))


### Bug Fixes

* **api:** Disable MCP server to fix TypeScript SDK package publishing ([8a4d2aa](https://github.com/lithic-com/lithic-node/commit/8a4d2aa3836e03a03de6aa83cb5ccf9a8ef74b59))


### Chores

* **internal:** update dependencies to address dependabot vulnerabilities ([fefdd61](https://github.com/lithic-com/lithic-node/commit/fefdd61fef00c32078fba74255eac7069c5025e7))
* **mcp-server:** improve instructions ([8051570](https://github.com/lithic-com/lithic-node/commit/80515701dff9212cda75a39a5ef9dfd2a02a877e))

## 0.131.0 (2026-03-05)

Full Changelog: [v0.130.0...v0.131.0](https://github.com/lithic-com/lithic-node/compare/v0.130.0...v0.131.0)

### Features

* **api:** add action_counts to rule performance reports and code to authorization actions ([b721196](https://github.com/lithic-com/lithic-node/commit/b7211961ba92cc5cd68ad633592b5428060e8478))
* **api:** Add Hold API for financial account fund reservations ([582aeb7](https://github.com/lithic-com/lithic-node/commit/582aeb7164a9e9523becb601a08e7393904cd4e5))
* **api:** Remove deprecated beneficial owner entities field ([e0b8292](https://github.com/lithic-com/lithic-node/commit/e0b8292748ddb37a3758a909c5e7314c511985e4))


### Chores

* **internal:** codegen related update ([e159665](https://github.com/lithic-com/lithic-node/commit/e159665256ba15bebdb4c4ddd7c27b57ce28e143))
* **internal:** codegen related update ([bccb03c](https://github.com/lithic-com/lithic-node/commit/bccb03cc6e6d046aa76dac2b77237233d1a614a7))

## 0.130.0 (2026-02-27)

Full Changelog: [v0.129.0...v0.130.0](https://github.com/lithic-com/lithic-node/compare/v0.129.0...v0.130.0)

### Features

* **api:** Add account holder entity endpoints ([3fb22ea](https://github.com/lithic-com/lithic-node/commit/3fb22eacba6bcf9e4ea5e96bc628a9e16c6a981d))
* **api:** Add INTEREST_AND_FEES_PAUSED substatus to financial account ([342cb07](https://github.com/lithic-com/lithic-node/commit/342cb0725d8b9d8645e20e7c7ca7a386ce657f36))
* **api:** Expose MIL interest schedules and loan tape configuration endpoints ([c71b835](https://github.com/lithic-com/lithic-node/commit/c71b835642458ce89a801ac770b4c5c7e2788a60))
* **mcp:** add an option to disable code tool ([c3f0f72](https://github.com/lithic-com/lithic-node/commit/c3f0f72caf3029aab0a066cffa1bee89096599f5))


### Bug Fixes

* **api:** Correct token_metadata field name in tokenization.approval_request schema ([b55c509](https://github.com/lithic-com/lithic-node/commit/b55c50939ea421b13dfa3443396476f54001b890))
* **docs/contributing:** correct pnpm link command ([49b3676](https://github.com/lithic-com/lithic-node/commit/49b3676c5eb963fb6608a65b3effb56e2162dc44))
* **mcp:** update prompt ([fe87cb7](https://github.com/lithic-com/lithic-node/commit/fe87cb730b53bbdfab52ee644a245393045c7808))


### Chores

* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([b11e333](https://github.com/lithic-com/lithic-node/commit/b11e3337b479aa0b2eab7ae5aaa914d5ab0cd599))
* **internal:** fix MCP Dockerfiles so they can be built without buildkit ([d654204](https://github.com/lithic-com/lithic-node/commit/d654204ff237b1ff579d704fd69518ff5f604dc0))
* **internal:** make MCP code execution location configurable via a flag ([d7ce232](https://github.com/lithic-com/lithic-node/commit/d7ce232aec15b1fd054e8ef2b29d19d54627fcea))
* **internal:** move stringifyQuery implementation to internal function ([18e4250](https://github.com/lithic-com/lithic-node/commit/18e4250eccfe59f8e09a7c017cfa3745ad0b1d99))
* **internal:** upgrade @modelcontextprotocol/sdk and hono ([7e9cc7b](https://github.com/lithic-com/lithic-node/commit/7e9cc7b6d308347668dec9dc874cb0c3048fa17b))
* **mcp:** correctly update version in sync with sdk ([71e0dc6](https://github.com/lithic-com/lithic-node/commit/71e0dc6a360f33aacffbd34619282022d8128060))
* update mock server docs ([6657e0d](https://github.com/lithic-com/lithic-node/commit/6657e0d898b31c05c58a76c6babff472fc1dfbef))


### Documentation

* Remove CONDITIONAL_BLOCK from docs ([79f3258](https://github.com/lithic-com/lithic-node/commit/79f3258e3eb1813e2dbded5b0abc956873035654))

## 0.129.0 (2026-02-19)

Full Changelog: [v0.128.0...v0.129.0](https://github.com/lithic-com/lithic-node/compare/v0.128.0...v0.129.0)

### Features

* **api:** Add /v2/auth_rules/results endpoint for listing rule evaluation data ([9e5d574](https://github.com/lithic-com/lithic-node/commit/9e5d574525ae1e2e01a956855aae828c6e08c420))
* **api:** Add amounts object to ASA request ([533b912](https://github.com/lithic-com/lithic-node/commit/533b912c6b1a7d23aea8c05ad75317bba22519b7))
* **api:** Add hold token field to book transfers ([baf17ff](https://github.com/lithic-com/lithic-node/commit/baf17ff77dabd8ed4bf8546c4a6a18addbfe6601))
* **api:** Add naics_code to account holder requests/responses ([432e7ee](https://github.com/lithic-com/lithic-node/commit/432e7ee8bc80d84fe7f5f5aecc3f60cab6ed8d0f))
* **api:** Add network specific wallet recommendation reasons ([aa17d4f](https://github.com/lithic-com/lithic-node/commit/aa17d4fdc3148dd62b7127fa3f9c8b3b0af74a14))
* **api:** Add PENDING_REVIEW status to KYB enrollment simulation ([a1f5c47](https://github.com/lithic-com/lithic-node/commit/a1f5c4730507bd97b221acf4b640db5a2a0f37ea))
* **api:** Add result schemas for Authorization and Authentication (3DS) actions ([563b5ff](https://github.com/lithic-com/lithic-node/commit/563b5ff74a562bff3ae58ad0c40854fdd56acbe3))
* **mcp:** add initial server instructions ([12f5335](https://github.com/lithic-com/lithic-node/commit/12f53350ad370fd5bf432cadfed0d3d331c5b89d))
* **mcp:** allow specifying environment via remote server ([f2bbc59](https://github.com/lithic-com/lithic-node/commit/f2bbc59ef04e4c14c57e541d402148fcc5b7be1e))


### Bug Fixes

* **api:** Update /v2/auth_rules/results endpoint parameter naming and action types ([1b369cc](https://github.com/lithic-com/lithic-node/commit/1b369cc6b4c8ae66540c4850aa53e7f8ef02d269))
* **client:** avoid memory leak with abort signals ([ef3a98b](https://github.com/lithic-com/lithic-node/commit/ef3a98b4be36ad25c38460ed73d95fe4dd25e89f))
* **client:** avoid removing abort listener too early ([eb0e7f7](https://github.com/lithic-com/lithic-node/commit/eb0e7f7bb4ad01a6046437456506eb9d45764119))
* **mcp:** do not fallback on baseUrl if environment env variable is set ([07d71d3](https://github.com/lithic-com/lithic-node/commit/07d71d3bdb85356c58e1dc3a02e93aebea40a824))
* **mcp:** initialize SDK lazily to avoid failing the connection on init errors ([ce8805e](https://github.com/lithic-com/lithic-node/commit/ce8805ece7454a6b404c605774116c8d431172b9))


### Chores

* **client:** do not parse responses with empty content-length ([f8fdb77](https://github.com/lithic-com/lithic-node/commit/f8fdb779afbcd80ca0666a4622264f8a2740f140))
* **client:** restructure abort controller binding ([45461df](https://github.com/lithic-com/lithic-node/commit/45461df7cce254242b58ce8a7e191f691fb757a1))
* configure new SDK language ([a09926d](https://github.com/lithic-com/lithic-node/commit/a09926d7eee2338358ae33196a5b2e58b3c39b56))
* formatting ([1eb7005](https://github.com/lithic-com/lithic-node/commit/1eb700547c5d303febd261d074c964bf0f764a18))
* **internal/client:** fix form-urlencoded requests ([bb7b560](https://github.com/lithic-com/lithic-node/commit/bb7b56038292ac3dfe867136f9a6ca672f1bdbb5))
* **internal:** add health check to MCP server when running in HTTP mode ([7e123b2](https://github.com/lithic-com/lithic-node/commit/7e123b200417ff172942b68f26a540bfb6a23a7f))
* **internal:** allow basic filtering of methods allowed for MCP code mode ([d8c2ff7](https://github.com/lithic-com/lithic-node/commit/d8c2ff7d486e4b1df82840617d488cfa8741da9d))
* **internal:** allow setting x-stainless-api-key header on mcp server requests ([7536a61](https://github.com/lithic-com/lithic-node/commit/7536a61f2c295dbed86c5b9d92cd354ff3a1d4b1))
* **internal:** always generate MCP server dockerfiles and upgrade associated dependencies ([be9d995](https://github.com/lithic-com/lithic-node/commit/be9d995ae5db402dfc94767b34f5ae789dbcaaf5))
* **internal:** avoid type checking errors with ts-reset ([f48610b](https://github.com/lithic-com/lithic-node/commit/f48610bcf4c57dc7ab67d6117a04e9be5b424a1b))
* **internal:** cache fetch instruction calls in MCP server ([c2988db](https://github.com/lithic-com/lithic-node/commit/c2988db9eff89b5d1f084a43931dc5e4391f3874))
* **internal:** configure MCP Server hosting ([3feac24](https://github.com/lithic-com/lithic-node/commit/3feac242ccbf68dcddadf15443974965b7dbd9d7))
* **internal:** fix pagination internals not accepting option promises ([e258c68](https://github.com/lithic-com/lithic-node/commit/e258c6877e3100c092d48ec5c47f8817dd9fb93d))
* **internal:** improve layout of generated MCP server files ([8c08f2e](https://github.com/lithic-com/lithic-node/commit/8c08f2e7e35288e5d86274b55d871c8df35086f1))
* **internal:** refactor flag parsing for MCP servers and add debug flag ([5ddc39b](https://github.com/lithic-com/lithic-node/commit/5ddc39bb1a5c9506f97adc1b2a7c61be442278a1))
* **internal:** support oauth authorization code flow for MCP servers ([cc5b02e](https://github.com/lithic-com/lithic-node/commit/cc5b02ec9163804ea55fe607fec6a414d0802e9a))
* **mcp:** forward STAINLESS_API_KEY to docs search endpoint ([fc74254](https://github.com/lithic-com/lithic-node/commit/fc74254995d5d5e92ddcd3ef01e8ea326c2dc026))


### Documentation

* Fix documentation of tokenization channel and tokenization source for tokenization rules ([35696df](https://github.com/lithic-com/lithic-node/commit/35696dfef306ec17da89ff762b59aea931f6a2e5))

## 0.128.0 (2026-01-27)

Full Changelog: [v0.127.0...v0.128.0](https://github.com/lithic-com/lithic-node/compare/v0.127.0...v0.128.0)

### Features

* **api:** Add card.updated event ([ca68a38](https://github.com/lithic-com/lithic-node/commit/ca68a38160a3bb1aa0fce29571f5c8211ecb4079))
* **api:** Add idempotency key to cards POST and PATCH endpoints ([98afb05](https://github.com/lithic-com/lithic-node/commit/98afb051ae43204a74957b83edbc1b91bb89d6d1))
* **api:** Add merchant location fields to simulator endpoints ([1b156ef](https://github.com/lithic-com/lithic-node/commit/1b156efbd099ea98a42c5edcb999017a7d79f36b))
* **api:** Add tags field to card transactions ([062acce](https://github.com/lithic-com/lithic-node/commit/062acce766eae609ab715b095cf1e4226b4d0b8b))
* **api:** make filter optional for Spend Velocity Auth Rules ([ef79410](https://github.com/lithic-com/lithic-node/commit/ef79410ccbc6a8c6409f80ec94704cd2fe138253))


### Bug Fixes

* **api:** Correct field name from ach_hold__period to ach_hold_period ([ead10f3](https://github.com/lithic-com/lithic-node/commit/ead10f32c6352afe9af48fb91d7573cd4f7ab00f))
* **api:** mark AppleWebPushProvisioningResponse fields required ([3bb4fc1](https://github.com/lithic-com/lithic-node/commit/3bb4fc1d5d202fb0b04da2fd3940a67578618580))
* **api:** rename WIRE_DRAWDOWN_REQUEST to WIRE_INBOUND_DRAWDOWN_REQUEST ([ef79410](https://github.com/lithic-com/lithic-node/commit/ef79410ccbc6a8c6409f80ec94704cd2fe138253))


### Chores

* Add spec linter for YAML and folded style multiline strings ([eefbc00](https://github.com/lithic-com/lithic-node/commit/eefbc0001bd83cdd8d54f04ab0429a9d3d38d8e7))
* **ci:** upgrade `actions/github-script` ([cd54d0d](https://github.com/lithic-com/lithic-node/commit/cd54d0dfd14ad79f5a7ad017f901b9b35a2b4e89))
* configure new SDK language ([19ac828](https://github.com/lithic-com/lithic-node/commit/19ac828b81e7c57de8ccd7ead0839b0e47d909b9))
* fix typo in descriptions ([79ba3d6](https://github.com/lithic-com/lithic-node/commit/79ba3d6e33009523bb7cec77e96dca6ca94d3c7d))
* **internal:** codegen related update ([9468191](https://github.com/lithic-com/lithic-node/commit/94681910790a2cc3db84c31cb4dd4fe9f4e36cad))
* **internal:** configure MCP Server hosting ([4bda069](https://github.com/lithic-com/lithic-node/commit/4bda069ffdcb973684b39afa14aa4124eb9bf764))
* **internal:** update `actions/checkout` version ([3de8381](https://github.com/lithic-com/lithic-node/commit/3de8381be8cacf5cbd152c3945cb709f1ed9a145))
* **internal:** upgrade babel, qs, js-yaml ([5940b21](https://github.com/lithic-com/lithic-node/commit/5940b21506bacce1935195f6752b4b5293803c4e))
* Rework event type generation to support spec splitting ([0466f6a](https://github.com/lithic-com/lithic-node/commit/0466f6abc05e245b96a3f7ea4e77917c0ceb2b0f))


### Documentation

* Remove deprecated tag from MERCHANT_LOCKED card type ([112880e](https://github.com/lithic-com/lithic-node/commit/112880eaafa3d40d570af8710d4060423c46b65f))

## 0.127.0 (2026-01-08)

Full Changelog: [v0.126.0...v0.127.0](https://github.com/lithic-com/lithic-node/compare/v0.126.0...v0.127.0)

### Features

* **api:** Add card state attribute to tokenization rules ([0a56f6a](https://github.com/lithic-com/lithic-node/commit/0a56f6a01d6965c24dde06bdc1e56f252235a575))
* **api:** Add event_type to ASA request and 3DS decisioning request ([0a56f6a](https://github.com/lithic-com/lithic-node/commit/0a56f6a01d6965c24dde06bdc1e56f252235a575))
* **api:** add external_id to payment_event ([538d96e](https://github.com/lithic-com/lithic-node/commit/538d96e5eba1b99e56839f5b0aac87496b681279))
* **api:** add get /v1/transfer_limits endpoint ([538d96e](https://github.com/lithic-com/lithic-node/commit/538d96e5eba1b99e56839f5b0aac87496b681279))
* **api:** add post /v1/book_transfers/{book_transfer_token}/retry endpoint ([538d96e](https://github.com/lithic-com/lithic-node/commit/538d96e5eba1b99e56839f5b0aac87496b681279))
* **api:** Add user defined status to ledger accounts ([0a56f6a](https://github.com/lithic-com/lithic-node/commit/0a56f6a01d6965c24dde06bdc1e56f252235a575))
* **api:** add WIRE_DRAWDOWN_REQUEST transfer type ([e7c375b](https://github.com/lithic-com/lithic-node/commit/e7c375bf328756a708d54e8a33e2ed154ebfeb93))
* **api:** Expose Payment Allocation Details ([0a56f6a](https://github.com/lithic-com/lithic-node/commit/0a56f6a01d6965c24dde06bdc1e56f252235a575))
* **api:** remove unnecessary X-Lithic-Pagination header ([e7c375b](https://github.com/lithic-com/lithic-node/commit/e7c375bf328756a708d54e8a33e2ed154ebfeb93))
* **api:** remove v1/aggregate_balances and related models ([0078e74](https://github.com/lithic-com/lithic-node/commit/0078e74adc26ff15a7340684c1b07b662e500e01))


### Bug Fixes

* **docs:** remove extraneous example object fields ([3ba95e6](https://github.com/lithic-com/lithic-node/commit/3ba95e64b6eea6893359d17a21d66eab3a93219b))


### Chores

* break long lines in snippets into multiline ([5e9608e](https://github.com/lithic-com/lithic-node/commit/5e9608eda7596bc4d7d621013feb6900f4caae98))
* formatting ([0b4c11e](https://github.com/lithic-com/lithic-node/commit/0b4c11edeffb476c403be5b84c1e310fd5dfc063))
* **internal:** codegen related update ([a06ac86](https://github.com/lithic-com/lithic-node/commit/a06ac867f0c60f77fd92dfe6a7eac8e9c4967cd5))
* update code formatting ([0a56f6a](https://github.com/lithic-com/lithic-node/commit/0a56f6a01d6965c24dde06bdc1e56f252235a575))


### Documentation

* **api:** clarify description of token /  retry_token when it serves as idempotency key ([e7c375b](https://github.com/lithic-com/lithic-node/commit/e7c375bf328756a708d54e8a33e2ed154ebfeb93))
* Update language for Google Web Push Provisioning docs ([0a56f6a](https://github.com/lithic-com/lithic-node/commit/0a56f6a01d6965c24dde06bdc1e56f252235a575))

## 0.126.0 (2025-12-11)

Full Changelog: [v0.125.0...v0.126.0](https://github.com/lithic-com/lithic-node/compare/v0.125.0...v0.126.0)

### Features

* **api:** add webhook schemas to SDKs - add parse and parse_unsafe ([0722f58](https://github.com/lithic-com/lithic-node/commit/0722f581ee010030b4d30f277658811a8279779c))


### Chores

* remove some unnecessary custom code ([878587c](https://github.com/lithic-com/lithic-node/commit/878587c4e1e90f9ff812845ba61b20309890be0b))
* replace custom webhook signature verification with standardwebhooks ([0722f58](https://github.com/lithic-com/lithic-node/commit/0722f581ee010030b4d30f277658811a8279779c))


### Documentation

* update webhooks section in readme ([5548a43](https://github.com/lithic-com/lithic-node/commit/5548a43ab7e079ae601b5ea6ac0e43c3e6caf13d))
* update webhooks section in readme ([63639e0](https://github.com/lithic-com/lithic-node/commit/63639e09b4c88261f1fdf96f7d966185b9f6993a))

## 0.125.0 (2025-12-09)

Full Changelog: [v0.124.0...v0.125.0](https://github.com/lithic-com/lithic-node/compare/v0.124.0...v0.125.0)

### Features

* **api:** add bulk card creation APIs ([cbe8285](https://github.com/lithic-com/lithic-node/commit/cbe82854fa79d7b47a32b94fd75c37e51b347d40))
* **api:** Add event_streams to auth rules APIs ([26629d1](https://github.com/lithic-com/lithic-node/commit/26629d1c35f425be70379cbab4d398bc7aaf5fdb))
* **api:** add Google WPP to SDKs ([7fd2c61](https://github.com/lithic-com/lithic-node/commit/7fd2c611c7d496a0bdab898bf1b7d2ce9bde0342))
* **api:** add IS_AFTER / IS_BEFORE operators to Auth Rule APIs ([7fd2c61](https://github.com/lithic-com/lithic-node/commit/7fd2c611c7d496a0bdab898bf1b7d2ce9bde0342))
* **api:** Add new fee types ([26629d1](https://github.com/lithic-com/lithic-node/commit/26629d1c35f425be70379cbab4d398bc7aaf5fdb))
* **api:** Add optional ach_hold_period ([26629d1](https://github.com/lithic-com/lithic-node/commit/26629d1c35f425be70379cbab4d398bc7aaf5fdb))
* **api:** support event_streams in auth_rules list endpoint ([7b39654](https://github.com/lithic-com/lithic-node/commit/7b396543652adc2a8138a39be7043824bbc6ac85))


### Bug Fixes

* **api:** extract several common types to reduce duplication ([cbe8285](https://github.com/lithic-com/lithic-node/commit/cbe82854fa79d7b47a32b94fd75c37e51b347d40))
* **mcp:** correct code tool API endpoint ([01caa79](https://github.com/lithic-com/lithic-node/commit/01caa79422659c90e274b449ee882fdd7c04cef2))
* **mcp:** return correct lines on typescript errors ([ee744e3](https://github.com/lithic-com/lithic-node/commit/ee744e3c2f84fc53b220a483334f7e4c7914f286))


### Chores

* **client:** fix logger property type ([fdcf76c](https://github.com/lithic-com/lithic-node/commit/fdcf76c889a05ef505a61380814da7ec7b18080b))
* **internal:** codegen related update ([c904aa8](https://github.com/lithic-com/lithic-node/commit/c904aa8b4ad89daf3435b02b52c1e10f56d534fa))
* **internal:** codegen related update ([29cac70](https://github.com/lithic-com/lithic-node/commit/29cac7024024a9761e9b16d73a6d758184b2d8d1))
* **internal:** upgrade eslint ([4350d98](https://github.com/lithic-com/lithic-node/commit/4350d987faf057810107110ce2fb4d8dfaa7e59a))


### Documentation

* **api:** clarify error 422 for 3DS challenge response ([7fd2c61](https://github.com/lithic-com/lithic-node/commit/7fd2c611c7d496a0bdab898bf1b7d2ce9bde0342))

## 0.124.0 (2025-11-24)

Full Changelog: [v0.112.1...v0.124.0](https://github.com/lithic-com/lithic-node/compare/v0.112.1...v0.124.0)

### Features

* **api:** major upgrade of Typescript SDK ([8d54827](https://github.com/lithic-com/lithic-node/commit/8d548272e8f0146c25c67b163fd15db9a85e2027))


### Chores

* sync repo ([447f84e](https://github.com/lithic-com/lithic-node/commit/447f84e3bcd4da99daa85a9cf84fe089e09c7e27))

## 0.112.1 (2025-08-04)

Full Changelog: [v0.112.0...v0.112.1](https://github.com/lithic-com/lithic-node/compare/v0.112.0...v0.112.1)

### Features

* **api:** adds new Account Activity API ([ef676b8](https://github.com/lithic-com/lithic-node/commit/ef676b8cef81a8cc383d3098615bfa9650ea35ce))


### Chores

* **internal:** remove redundant imports config ([aea4fa8](https://github.com/lithic-com/lithic-node/commit/aea4fa8ec0c360a472eb9821488ecd1bafa06994))

## 0.112.0 (2025-07-28)

Full Changelog: [v0.111.0...v0.112.0](https://github.com/lithic-com/lithic-node/compare/v0.111.0...v0.112.0)

### Features

* **api:** updates Transaction retrieve response to match API ([956374d](https://github.com/lithic-com/lithic-node/commit/956374d59abec62614ee0e1031d75e4893c62c2e))

## 0.111.0 (2025-07-23)

Full Changelog: [v0.110.0...v0.111.0](https://github.com/lithic-com/lithic-node/compare/v0.110.0...v0.111.0)

### Features

* **api:** adds new Auth Rules Scope and Settlement Details type ([7e07bc1](https://github.com/lithic-com/lithic-node/commit/7e07bc1e832b8ebc55aa5d6fd294aa5b6d8e95f0))


### Chores

* **docs:** update Account Holder deprecation formatting ([4333988](https://github.com/lithic-com/lithic-node/commit/4333988dea5be81f742719fdbb6139f6bc837664))

## 0.110.0 (2025-07-15)

Full Changelog: [v0.109.0...v0.110.0](https://github.com/lithic-com/lithic-node/compare/v0.109.0...v0.110.0)

### Features

* **api:** adds Network Programs and Account/Card Sub-statuses ([ac6bf9d](https://github.com/lithic-com/lithic-node/commit/ac6bf9d63fb768ec914d6d1a968ecd5b63b8ea9d))


### Chores

* make some internal functions async ([84d6291](https://github.com/lithic-com/lithic-node/commit/84d62910fc606cede794d7a75d23a032c40decc4))

## 0.109.0 (2025-07-03)

Full Changelog: [v0.108.0...v0.109.0](https://github.com/lithic-com/lithic-node/compare/v0.108.0...v0.109.0)

### Features

* **api:** api update ([77e4a46](https://github.com/lithic-com/lithic-node/commit/77e4a4642138978f0b7ccf6bbefceea2d37b5ffc))

## 0.108.0 (2025-07-03)

Full Changelog: [v0.107.0...v0.108.0](https://github.com/lithic-com/lithic-node/compare/v0.107.0...v0.108.0)

### Features

* **api:** api update ([86aeaf5](https://github.com/lithic-com/lithic-node/commit/86aeaf5e75d3431bb2283968f1a137312b8fd441))

## 0.107.0 (2025-07-02)

Full Changelog: [v0.106.1...v0.107.0](https://github.com/lithic-com/lithic-node/compare/v0.106.1...v0.107.0)

### Features

* **api:** add models for merchant_lock_parameters and conditional_3ds_action_parameters ([932b3b4](https://github.com/lithic-com/lithic-node/commit/932b3b46e3590ffbf87fce99f937bd6a57ed6fbc))
* **api:** api update ([d8fc06f](https://github.com/lithic-com/lithic-node/commit/d8fc06f1ed9bd0071a281509adebb7f3944e2679))


### Bug Fixes

* **client:** don't send `Content-Type` for bodyless methods ([c277f5e](https://github.com/lithic-com/lithic-node/commit/c277f5e84bb32e44c55fd16c77db11679ef8a5ad))


### Chores

* mention unit type in timeout docs ([14cdd27](https://github.com/lithic-com/lithic-node/commit/14cdd2726ea4eceaa92b72522bc5a993c9650d30))

## 0.106.1 (2025-06-29)

Full Changelog: [v0.106.0...v0.106.1](https://github.com/lithic-com/lithic-node/compare/v0.106.0...v0.106.1)

### Bug Fixes

* **ci:** correct conditional ([1282914](https://github.com/lithic-com/lithic-node/commit/128291446e093aa9092b0993750cec460839e60a))


### Chores

* **ci:** only run for pushes and fork pull requests ([94ada3e](https://github.com/lithic-com/lithic-node/commit/94ada3e7857ea2d4f313422b492ae053f5b65365))
* **internal:** manual updates ([fe8205e](https://github.com/lithic-com/lithic-node/commit/fe8205e6eb43e30132c34be7e7880ca3646a0b7f))

## 0.106.0 (2025-06-27)

Full Changelog: [v0.105.0...v0.106.0](https://github.com/lithic-com/lithic-node/compare/v0.105.0...v0.106.0)

### Features

* **client:** adds support for on-demand Auth Rule Performance Reports ([bef8079](https://github.com/lithic-com/lithic-node/commit/bef807998eea5e4189f92fe037a3f34a13227a9c))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([0551c7c](https://github.com/lithic-com/lithic-node/commit/0551c7c12b94bae5101c1c4e4fe93ec6d8dc5155))

## 0.105.0 (2025-06-23)

Full Changelog: [v0.104.0...v0.105.0](https://github.com/lithic-com/lithic-node/compare/v0.104.0...v0.105.0)

### Features

* **api:** add CLOSED account state option and UNVERIFIED verification method ([779fc1d](https://github.com/lithic-com/lithic-node/commit/779fc1dbefde25af64746c478a0463204881a5cc))
* **client:** add support for endpoint-specific base URLs ([5351646](https://github.com/lithic-com/lithic-node/commit/5351646a5adaabcd75c94ce3f79e97f6e82d1991))
* **client:** adds endpoint to register an account number on a Financial Account ([48bfcca](https://github.com/lithic-com/lithic-node/commit/48bfcca8844f2f5eb1e327f643b3f1045d8e9ad1))
* **client:** adds support for 3DS to Auth Rules ([b025f79](https://github.com/lithic-com/lithic-node/commit/b025f79ed419867818490d05790d070703430040))


### Bug Fixes

* publish script — handle NPM errors correctly ([5d9df71](https://github.com/lithic-com/lithic-node/commit/5d9df71546b2879d46fb780a4c05b0e6a71464fd))


### Chores

* **api:** mark some methods as deprecated ([55ca4f7](https://github.com/lithic-com/lithic-node/commit/55ca4f74ff18db37b26e79d434c305ac98fa6540))
* **ci:** enable for pull requests ([ad4bab3](https://github.com/lithic-com/lithic-node/commit/ad4bab3be985580e9425c7ad999e2c2c160401f4))
* **docs:** grammar improvements ([c865442](https://github.com/lithic-com/lithic-node/commit/c86544253bfd618490ebbce5a7d5f7dbdcee1844))
* **docs:** use top-level-await in example snippets ([eef2b95](https://github.com/lithic-com/lithic-node/commit/eef2b95ae499d44432c5132700dcea820a4df936))
* improve publish-npm script --latest tag logic ([926af31](https://github.com/lithic-com/lithic-node/commit/926af3149944b4cff98d184aea5a4ad413c5acb6))
* **internal:** make base APIResource abstract ([57924eb](https://github.com/lithic-com/lithic-node/commit/57924eb4f90d1a6afa9bf9b8ddc3b40dde397074))


### Documentation

* **pagination:** improve naming ([e8f3074](https://github.com/lithic-com/lithic-node/commit/e8f307463828d4829c1d654479af634d23f948cd))


### Refactors

* **types:** replace Record with mapped types ([e256fb9](https://github.com/lithic-com/lithic-node/commit/e256fb97cb883c61226295cfca28bf4bf9e02d5d))

## 0.104.0 (2025-05-15)

Full Changelog: [v0.103.0...v0.104.0](https://github.com/lithic-com/lithic-node/compare/v0.103.0...v0.104.0)

### Features

* **api:** new Funding Events and Card Web Provision API's ([f20f1fd](https://github.com/lithic-com/lithic-node/commit/f20f1fdb13c585a36caf6e2fe8f2213b09b7cc23))

## 0.103.0 (2025-05-12)

Full Changelog: [v0.102.1...v0.103.0](https://github.com/lithic-com/lithic-node/compare/v0.102.1...v0.103.0)

### Features

* **api:** manual updates ([83bc985](https://github.com/lithic-com/lithic-node/commit/83bc985b0460c15ae2f4e95d40520788dab08fb5))


### Documentation

* add examples to tsdocs ([a7ba231](https://github.com/lithic-com/lithic-node/commit/a7ba2317abd52bc6ccaf4a2fe817293821850c3e))
* remove or fix invalid readme examples ([96ecf00](https://github.com/lithic-com/lithic-node/commit/96ecf0028c67d53c228e09ad88f55629b841b139))

## 0.102.1 (2025-05-06)

Full Changelog: [v0.102.0...v0.102.1](https://github.com/lithic-com/lithic-node/compare/v0.102.0...v0.102.1)

### Bug Fixes

* **internals:** fix servers entry for /v2/auth_rules.get ([ac57bb0](https://github.com/lithic-com/lithic-node/commit/ac57bb0ab422f1f472f124359682557d3bb3e8f5))


### Chores

* **ci:** bump node version for release workflows ([052ebca](https://github.com/lithic-com/lithic-node/commit/052ebca9fd7d44344c396594ea4b04e44b702073))
* **docs:** add missing deprecation warnings ([72ba0aa](https://github.com/lithic-com/lithic-node/commit/72ba0aad3671d441d20eb20f7e97f258fa8560d8))


### Documentation

* **readme:** fix typo ([19e6113](https://github.com/lithic-com/lithic-node/commit/19e6113d980562958bd9bcde6a6653649cdd6b08))

## 0.102.0 (2025-04-29)

Full Changelog: [v0.101.0...v0.102.0](https://github.com/lithic-com/lithic-node/compare/v0.101.0...v0.102.0)

### Features

* **api:** adds new merchant lock Auth Rule ([2d28881](https://github.com/lithic-com/lithic-node/commit/2d28881c58a50fb360d4dbc2efe305c4d959117f))


### Chores

* **ci:** add timeout thresholds for CI jobs ([f6f9a6c](https://github.com/lithic-com/lithic-node/commit/f6f9a6ce92f18a82507edef0eff2723a65ef47f5))
* **ci:** only use depot for staging repos ([f094198](https://github.com/lithic-com/lithic-node/commit/f094198d1ca3e80abff2534ac09d12b71bddb546))
* **ci:** run on more branches and use depot runners ([b123255](https://github.com/lithic-com/lithic-node/commit/b123255639aa86d78a8fc06149eaa01fcbc64633))

## 0.101.0 (2025-04-21)

Full Changelog: [v0.100.0...v0.101.0](https://github.com/lithic-com/lithic-node/compare/v0.100.0...v0.101.0)

### Features

* **api:** updates to Card definition for PCI clarity ([7088a21](https://github.com/lithic-com/lithic-node/commit/7088a218f73b332205d2b4780f8e8b51db9ca618))


### Bug Fixes

* **internal:** refresh schemas ([97444bc](https://github.com/lithic-com/lithic-node/commit/97444bc8859f2aa4d35dd4625fcf576c8aae3b47))
* **internals:** fix Card schema definition ([9105670](https://github.com/lithic-com/lithic-node/commit/91056706d67f2e0f6bd34ea1fecafebc1c57f016))


### Chores

* **client:** minor internal fixes ([1bd6715](https://github.com/lithic-com/lithic-node/commit/1bd67153b96670b1d60d784a67cc4aeaa875d8c0))
* **internal:** codegen related update ([86735a0](https://github.com/lithic-com/lithic-node/commit/86735a0fbafa8cf7b8d20ff14c4805ad85c60695))
* **internal:** reduce CI branch coverage ([ff24f91](https://github.com/lithic-com/lithic-node/commit/ff24f911753215dc6bdfa3205336eac7614f5c32))

## 0.100.0 (2025-04-09)

Full Changelog: [v0.99.0...v0.100.0](https://github.com/lithic-com/lithic-node/compare/v0.99.0...v0.100.0)

### Features

* **api:** manual updates ([cb9ff45](https://github.com/lithic-com/lithic-node/commit/cb9ff45df4aee95f075655ed207278ae3315d1bb))


### Chores

* configure new SDK language ([11e6d26](https://github.com/lithic-com/lithic-node/commit/11e6d26f951191902873f579bc7d01acf8f48ae2))
* **internal:** upload builds and expand CI branch coverage ([#669](https://github.com/lithic-com/lithic-node/issues/669)) ([0c21c35](https://github.com/lithic-com/lithic-node/commit/0c21c3579e917601560694b21f2611905b30007c))
* **tests:** improve enum examples ([#667](https://github.com/lithic-com/lithic-node/issues/667)) ([0fcc400](https://github.com/lithic-com/lithic-node/commit/0fcc40077890403cf48eec36a168edaf1757b6ef))

## 0.99.0 (2025-04-08)

Full Changelog: [v0.98.0...v0.99.0](https://github.com/lithic-com/lithic-node/compare/v0.98.0...v0.99.0)

### Features

* **api:** introduce TransactionSeries and update ShippingMethod fields ([#665](https://github.com/lithic-com/lithic-node/issues/665)) ([515ce4f](https://github.com/lithic-com/lithic-node/commit/515ce4f884a95c54fb5ee19a59f99898d0cccb5f))

## 0.98.0 (2025-04-07)

Full Changelog: [v0.97.5...v0.98.0](https://github.com/lithic-com/lithic-node/compare/v0.97.5...v0.98.0)

### Features

* **api:** new resend endpoint for Event Subscriptions ([#663](https://github.com/lithic-com/lithic-node/issues/663)) ([cb6fa3b](https://github.com/lithic-com/lithic-node/commit/cb6fa3b6cd1f8ef22016b65764cee038bf060bf0))


### Chores

* **internal:** only run examples workflow in main repo ([#661](https://github.com/lithic-com/lithic-node/issues/661)) ([868a6b3](https://github.com/lithic-com/lithic-node/commit/868a6b33adad6074ec839f21ec9e8699be57e508))

## 0.97.5 (2025-04-04)

Full Changelog: [v0.97.4...v0.97.5](https://github.com/lithic-com/lithic-node/compare/v0.97.4...v0.97.5)

### Bug Fixes

* **mcp:** remove unused tools.ts ([#658](https://github.com/lithic-com/lithic-node/issues/658)) ([32d6597](https://github.com/lithic-com/lithic-node/commit/32d65972045428a43ba8790b06c8f61248a8be77))

## 0.97.4 (2025-04-03)

Full Changelog: [v0.97.3...v0.97.4](https://github.com/lithic-com/lithic-node/compare/v0.97.3...v0.97.4)

### Bug Fixes

* **api:** improve type resolution when importing as a package ([#656](https://github.com/lithic-com/lithic-node/issues/656)) ([ba46854](https://github.com/lithic-com/lithic-node/commit/ba468549326405246627fb874acd34181f32236e))


### Chores

* **internal:** add aliases for Record and Array ([#654](https://github.com/lithic-com/lithic-node/issues/654)) ([2172c3f](https://github.com/lithic-com/lithic-node/commit/2172c3f30c7c1b0ac2f39ad8081675b4d26e107c))

## 0.97.3 (2025-04-02)

Full Changelog: [v0.97.2...v0.97.3](https://github.com/lithic-com/lithic-node/compare/v0.97.2...v0.97.3)

### Bug Fixes

* **client:** send `X-Stainless-Timeout` in seconds ([#652](https://github.com/lithic-com/lithic-node/issues/652)) ([57013d2](https://github.com/lithic-com/lithic-node/commit/57013d2248304cfb4ba92c2f1827d7bb5d01e319))


### Chores

* internal codegen changes ([c0d866d](https://github.com/lithic-com/lithic-node/commit/c0d866d4189f76a437b45542cde92e0b3b695a40))
* internal codegen changes ([f25f411](https://github.com/lithic-com/lithic-node/commit/f25f41153f55e4598cf2b6b2354824966b206ccd))

## 0.97.2 (2025-03-27)

Full Changelog: [v0.97.1...v0.97.2](https://github.com/lithic-com/lithic-node/compare/v0.97.1...v0.97.2)

### Bug Fixes

* **internal:** work around https://github.com/vercel/next.js/issues/76881 ([#644](https://github.com/lithic-com/lithic-node/issues/644)) ([2dd0807](https://github.com/lithic-com/lithic-node/commit/2dd0807528642ead63efd19954d5887298aef742))


### Chores

* **api:** new attribute targets for Auth Rules and new Financial Account State schema ([#640](https://github.com/lithic-com/lithic-node/issues/640)) ([fd78b50](https://github.com/lithic-com/lithic-node/commit/fd78b50976f5765a23ee506e21f15db943d10a7c))
* **client:** expose headers on some streaming errors ([#643](https://github.com/lithic-com/lithic-node/issues/643)) ([07b00c4](https://github.com/lithic-com/lithic-node/commit/07b00c40d231b2a50fc795a7acd5045a05143551))
* fix typos ([#642](https://github.com/lithic-com/lithic-node/issues/642)) ([0236301](https://github.com/lithic-com/lithic-node/commit/023630196503bb939057c8130fda7f3fb06ff64b))
* **internal:** remove workflow condition ([#649](https://github.com/lithic-com/lithic-node/issues/649)) ([517409d](https://github.com/lithic-com/lithic-node/commit/517409dd2f10b911a80a3a49b477d74c268be8b1))

## 0.97.1 (2025-03-21)

Full Changelog: [v0.97.0...v0.97.1](https://github.com/lithic-com/lithic-node/compare/v0.97.0...v0.97.1)

### Bug Fixes

* avoid type error in certain environments ([#639](https://github.com/lithic-com/lithic-node/issues/639)) ([b992784](https://github.com/lithic-com/lithic-node/commit/b992784b405cd6e153a17dc5126ada6ec294dc3c))


### Chores

* **exports:** cleaner resource index imports ([#637](https://github.com/lithic-com/lithic-node/issues/637)) ([7b6a63e](https://github.com/lithic-com/lithic-node/commit/7b6a63e589a98a742915f8028ef458e2c65aed0a))
* **exports:** stop using path fallbacks ([#638](https://github.com/lithic-com/lithic-node/issues/638)) ([35e5671](https://github.com/lithic-com/lithic-node/commit/35e5671d98207bc282e9ad7cbf5a8f0a14bd026a))
* **internal:** update .stats.yml ([#635](https://github.com/lithic-com/lithic-node/issues/635)) ([4fc9697](https://github.com/lithic-com/lithic-node/commit/4fc96973ebb844606cc64e080931505ed4d44ea4))

## 0.97.0 (2025-03-18)

Full Changelog: [v0.96.1...v0.97.0](https://github.com/lithic-com/lithic-node/compare/v0.96.1...v0.97.0)

### Features

* **api:** updates to 2 `FinancialAccounts` endpoints and new `ExpireAuthorization` endpoint ([#633](https://github.com/lithic-com/lithic-node/issues/633)) ([98c338d](https://github.com/lithic-com/lithic-node/commit/98c338d65d04e9836d7f0ebbe82efb71bbc25578))

## 0.96.1 (2025-03-13)

Full Changelog: [v0.96.0...v0.96.1](https://github.com/lithic-com/lithic-node/compare/v0.96.0...v0.96.1)

### Bug Fixes

* **exports:** ensure resource imports don't require /index ([#632](https://github.com/lithic-com/lithic-node/issues/632)) ([e946a31](https://github.com/lithic-com/lithic-node/commit/e946a31890720c7776810ee62fa665f29f42a743))


### Chores

* **internal:** remove extra empty newlines ([#630](https://github.com/lithic-com/lithic-node/issues/630)) ([8053885](https://github.com/lithic-com/lithic-node/commit/8053885083798c43285f32ec0790b1bd3802177e))

## 0.96.0 (2025-03-12)

Full Changelog: [v0.95.0...v0.96.0](https://github.com/lithic-com/lithic-node/compare/v0.95.0...v0.96.0)

### Features

* add SKIP_BREW env var to ./scripts/bootstrap ([#625](https://github.com/lithic-com/lithic-node/issues/625)) ([27793b1](https://github.com/lithic-com/lithic-node/commit/27793b162365527284174715af36ac01c92713fc))
* **client:** accept RFC6838 JSON content types ([#627](https://github.com/lithic-com/lithic-node/issues/627)) ([a47891f](https://github.com/lithic-com/lithic-node/commit/a47891f393bb97bf2b2fe3270dea17136ccaf28f))
* **client:** update currency data type ([#629](https://github.com/lithic-com/lithic-node/issues/629)) ([406dde5](https://github.com/lithic-com/lithic-node/commit/406dde51c69018337109c67cd0f59c04b43e1e8d))


### Bug Fixes

* **ci:** rerun ci ([0d9adc3](https://github.com/lithic-com/lithic-node/commit/0d9adc3f1b553d66220a4085a08fc57ec944a9ba))
* **ci:** rerun ci ([a14b811](https://github.com/lithic-com/lithic-node/commit/a14b81146a07bf4ca9a4bb67d603ef7661e0af8d))


### Chores

* **api:** release of Network Totals reporting and new filters for Velocity Limit Rules ([#628](https://github.com/lithic-com/lithic-node/issues/628)) ([e3f72e3](https://github.com/lithic-com/lithic-node/commit/e3f72e36cbf3ac1516ceb1125f35d0692def7e7d))
* **client:** deprecate some fields ([406dde5](https://github.com/lithic-com/lithic-node/commit/406dde51c69018337109c67cd0f59c04b43e1e8d))


### Documentation

* update some descriptions ([406dde5](https://github.com/lithic-com/lithic-node/commit/406dde51c69018337109c67cd0f59c04b43e1e8d))

## 0.95.0 (2025-03-04)

Full Changelog: [v0.94.0...v0.95.0](https://github.com/lithic-com/lithic-node/compare/v0.94.0...v0.95.0)

### Features

* **api:** new Settlement API endpoints and changes to update Account Holder endpoint ([#624](https://github.com/lithic-com/lithic-node/issues/624)) ([ba30590](https://github.com/lithic-com/lithic-node/commit/ba305903038db209948addf9f6702848035e117f))


### Chores

* **api:** adds new `Internal` Category for FinancialTransactions ([#622](https://github.com/lithic-com/lithic-node/issues/622)) ([403118d](https://github.com/lithic-com/lithic-node/commit/403118d1a4d2a16a97510b63d2c7bb31d857adb4))
* **internal:** add missing return type annotation ([#619](https://github.com/lithic-com/lithic-node/issues/619)) ([2b16b69](https://github.com/lithic-com/lithic-node/commit/2b16b69aab2e8a1f2d961f6a97528cf0dd36a8e9))
* **internal:** fix devcontainers setup ([#621](https://github.com/lithic-com/lithic-node/issues/621)) ([60d0e95](https://github.com/lithic-com/lithic-node/commit/60d0e956a04ca8b63ce5f6527e3045ff20715853))


### Documentation

* update URLs from stainlessapi.com to stainless.com ([#623](https://github.com/lithic-com/lithic-node/issues/623)) ([6f74793](https://github.com/lithic-com/lithic-node/commit/6f747938025659c61d72f12b4e7878101b6e7ca0))

## 0.94.0 (2025-02-13)

Full Changelog: [v0.93.0...v0.94.0](https://github.com/lithic-com/lithic-node/compare/v0.93.0...v0.94.0)

### Features

* **client:** send `X-Stainless-Timeout` header ([#615](https://github.com/lithic-com/lithic-node/issues/615)) ([fc14eab](https://github.com/lithic-com/lithic-node/commit/fc14eab46ff1b767876db683b0be66f1b1b55b83))
* **pagination:** avoid fetching when has_more: false ([#616](https://github.com/lithic-com/lithic-node/issues/616)) ([df66050](https://github.com/lithic-com/lithic-node/commit/df6605066b5b59b6244c21d15ee9ba008b7312d0))


### Bug Fixes

* **client:** fix export map for index exports ([#618](https://github.com/lithic-com/lithic-node/issues/618)) ([2ca13e4](https://github.com/lithic-com/lithic-node/commit/2ca13e4c7e53202c68f277aa6755518714a63da6))


### Chores

* **api:** new 3DS Event and new `challenge_metadata` property on Authentications ([#617](https://github.com/lithic-com/lithic-node/issues/617)) ([1da35d6](https://github.com/lithic-com/lithic-node/commit/1da35d6b031631ba156a463977c2849d1b4bb04c))
* **api:** new PaymentEventType for ACH Returns and small updates to 3DS AuthenticationResult ([#614](https://github.com/lithic-com/lithic-node/issues/614)) ([116f85b](https://github.com/lithic-com/lithic-node/commit/116f85bfeaf33d0a0963d3ec665dfbbf0bb29ef2))
* fix references to nested types ([#612](https://github.com/lithic-com/lithic-node/issues/612)) ([7b33255](https://github.com/lithic-com/lithic-node/commit/7b33255eeea77e3d2a60d130e3746aea7546cab0))

## 0.93.0 (2025-01-28)

Full Changelog: [v0.92.0...v0.93.0](https://github.com/lithic-com/lithic-node/compare/v0.92.0...v0.93.0)

### Features

* **api:** adds additional request types for updating an Auth Rule ([#610](https://github.com/lithic-com/lithic-node/issues/610)) ([1bdac49](https://github.com/lithic-com/lithic-node/commit/1bdac49ae1c6e01593713255503422139a4915d5))

## 0.92.0 (2025-01-24)

Full Changelog: [v0.91.1...v0.92.0](https://github.com/lithic-com/lithic-node/compare/v0.91.1...v0.92.0)

### Features

* **api:** adds additional fields to TransactionEvents ([#609](https://github.com/lithic-com/lithic-node/issues/609)) ([0404528](https://github.com/lithic-com/lithic-node/commit/040452865decbf9a4eaeff7064617b96bd8adc3a))


### Chores

* **api:** additional field added to 3DS Responses and Tokenization ([#607](https://github.com/lithic-com/lithic-node/issues/607)) ([bb098a5](https://github.com/lithic-com/lithic-node/commit/bb098a519c97f83d27841c9e3b5882678b91295c))

## 0.91.1 (2025-01-21)

Full Changelog: [v0.91.0...v0.91.1](https://github.com/lithic-com/lithic-node/compare/v0.91.0...v0.91.1)

### Bug Fixes

* reuse model in pagination items type ([#605](https://github.com/lithic-com/lithic-node/issues/605)) ([63d4498](https://github.com/lithic-com/lithic-node/commit/63d4498f22f60213e0890c5da5b7b24a18876db5))


### Chores

* add back compat aliases for LineItemListResponse ([3a8e040](https://github.com/lithic-com/lithic-node/commit/3a8e040e9888af8a6def5255945bcc406d995fde))
* **api:** adds `dpan` property to Tokenization ([#602](https://github.com/lithic-com/lithic-node/issues/602)) ([3c75229](https://github.com/lithic-com/lithic-node/commit/3c75229be3021d1f740bfb789572a4bc5ebb1548))
* **docs:** updates documentation for DPANs ([#603](https://github.com/lithic-com/lithic-node/issues/603)) ([753bcf0](https://github.com/lithic-com/lithic-node/commit/753bcf08b14cab4cee3096d89a2c05e1e5d8676f))
* **internal:** add test ([#604](https://github.com/lithic-com/lithic-node/issues/604)) ([12512e5](https://github.com/lithic-com/lithic-node/commit/12512e5cf67f3ffab2c23277e77e2bef344a36a8))
* **types:** add `| undefined` to client options properties ([#600](https://github.com/lithic-com/lithic-node/issues/600)) ([ca52615](https://github.com/lithic-com/lithic-node/commit/ca52615019660445ef7ce335d6d861f3afcce392))


### Documentation

* update deprecation messages ([#606](https://github.com/lithic-com/lithic-node/issues/606)) ([bf042c0](https://github.com/lithic-com/lithic-node/commit/bf042c0c1125cd35a82fe4c3212522faf9e7ee6d))

## 0.91.0 (2025-01-14)

Full Changelog: [v0.90.0...v0.91.0](https://github.com/lithic-com/lithic-node/compare/v0.90.0...v0.91.0)

### ⚠ BREAKING CHANGES

* **types:** improve auth rules types ([#599](https://github.com/lithic-com/lithic-node/issues/599))

### Features

* **types:** improve auth rules types ([#599](https://github.com/lithic-com/lithic-node/issues/599)) ([18357c6](https://github.com/lithic-com/lithic-node/commit/18357c6b94cfcd887bd12f64b4e450c52f8c131b))


### Bug Fixes

* **client:** normalize method ([#589](https://github.com/lithic-com/lithic-node/issues/589)) ([4db0108](https://github.com/lithic-com/lithic-node/commit/4db0108ea4b53646997f17751734367b140f9a95))
* **client:** reexport resource as value ([#597](https://github.com/lithic-com/lithic-node/issues/597)) ([e22d6ee](https://github.com/lithic-com/lithic-node/commit/e22d6ee2c907f4c6bb0bf68187a3c6eb25d5f699))


### Chores

* **api:** updates to documentation and additional filter for status on Transactions ([#598](https://github.com/lithic-com/lithic-node/issues/598)) ([14b7eea](https://github.com/lithic-com/lithic-node/commit/14b7eeaa6f2e7b2710c091b2a5c2ef06ceab1b4e))
* bump license year ([#592](https://github.com/lithic-com/lithic-node/issues/592)) ([5d71f77](https://github.com/lithic-com/lithic-node/commit/5d71f774418efb513bc9c6f4186490be098d210d))
* **internal:** change formatting ([#596](https://github.com/lithic-com/lithic-node/issues/596)) ([893a5c8](https://github.com/lithic-com/lithic-node/commit/893a5c8336bed9f84493f3d8e88f789691fce75c))
* **internal:** update examples ([#594](https://github.com/lithic-com/lithic-node/issues/594)) ([c9c7542](https://github.com/lithic-com/lithic-node/commit/c9c75425124d4dd28091db3c8a5a11590bf04529))
* **types:** use `declare namespace` ([#593](https://github.com/lithic-com/lithic-node/issues/593)) ([148afbe](https://github.com/lithic-com/lithic-node/commit/148afbed5601a99c583fbf5756e5fe528ae128ae))


### Documentation

* minor formatting changes ([#591](https://github.com/lithic-com/lithic-node/issues/591)) ([53b3895](https://github.com/lithic-com/lithic-node/commit/53b3895d2e4bfdd11cf93ffddbca521fa4384741))
* **readme:** fix misplaced period ([#595](https://github.com/lithic-com/lithic-node/issues/595)) ([bc96dd1](https://github.com/lithic-com/lithic-node/commit/bc96dd1f2472488ac410d196437cc1be9c95f271))

## 0.90.0 (2024-12-18)

Full Changelog: [v0.89.0...v0.90.0](https://github.com/lithic-com/lithic-node/compare/v0.89.0...v0.90.0)

### ⚠ BREAKING CHANGES

* **api:** removes AccountHolder `resubmit` endpoint and `KYC_ADVANCED` workflow ([#588](https://github.com/lithic-com/lithic-node/issues/588))

### Features

* **api:** removes AccountHolder `resubmit` endpoint and `KYC_ADVANCED` workflow ([#588](https://github.com/lithic-com/lithic-node/issues/588)) ([d1fb982](https://github.com/lithic-com/lithic-node/commit/d1fb982138b0ff410c0d204f7438c05b5c577826))


### Chores

* **api:** new ConvertPhysical endpoint to convert a virtual card to a physical card ([#585](https://github.com/lithic-com/lithic-node/issues/585)) ([fd21fb6](https://github.com/lithic-com/lithic-node/commit/fd21fb62d7d6574485ba28f37309593ba71326b4))
* **internal:** fix some typos ([#587](https://github.com/lithic-com/lithic-node/issues/587)) ([c56f5bc](https://github.com/lithic-com/lithic-node/commit/c56f5bc454789b25bf8f1bcc9b42ce31897aa44e))

## 0.89.0 (2024-12-11)

Full Changelog: [v0.88.0...v0.89.0](https://github.com/lithic-com/lithic-node/compare/v0.88.0...v0.89.0)

### Features

* **api:** adds EventRuleResult to Transaction Events ([#579](https://github.com/lithic-com/lithic-node/issues/579)) ([fa60530](https://github.com/lithic-com/lithic-node/commit/fa60530532bbdee82d0942d9f4ac728c13cb6692))


### Bug Fixes

* events.resend was missing v1 url prefix ([01eabac](https://github.com/lithic-com/lithic-node/commit/01eabac8e48934b3daa090e2cfd79410d8b57fea))


### Chores

* **internal:** bump cross-spawn to v7.0.6 ([#582](https://github.com/lithic-com/lithic-node/issues/582)) ([bd9dcf1](https://github.com/lithic-com/lithic-node/commit/bd9dcf199079c65e0850e8a64937535e4df8b7e5))
* **internal:** remove unnecessary getRequestClient function ([#581](https://github.com/lithic-com/lithic-node/issues/581)) ([5a5e522](https://github.com/lithic-com/lithic-node/commit/5a5e52293916a0fc9e8792fe05e9e26c90f65b11))
* **internal:** update isAbsoluteURL ([#584](https://github.com/lithic-com/lithic-node/issues/584)) ([53a2eca](https://github.com/lithic-com/lithic-node/commit/53a2ecae22947f9603f46ceb2c2356008f0dca10))
* **types:** nicer error class types + jsdocs ([#583](https://github.com/lithic-com/lithic-node/issues/583)) ([2f91aae](https://github.com/lithic-com/lithic-node/commit/2f91aae98ea09bc247ef464424e07438f71550fd))

## 0.88.0 (2024-11-28)

Full Changelog: [v0.87.0...v0.88.0](https://github.com/lithic-com/lithic-node/compare/v0.87.0...v0.88.0)

### Features

* **api:** updates to Auth Rules numeric types, new Card Types and Authorization Rule Backtests ([#574](https://github.com/lithic-com/lithic-node/issues/574)) ([a005b55](https://github.com/lithic-com/lithic-node/commit/a005b55fd762404867e927b40d9981f077ce1d33))
* **internal:** make git install file structure match npm ([#577](https://github.com/lithic-com/lithic-node/issues/577)) ([866b317](https://github.com/lithic-com/lithic-node/commit/866b317607fff59457b46eeddea3362d849b98f6))


### Chores

* **api:** add backtest methods to AuthRules ([#576](https://github.com/lithic-com/lithic-node/issues/576)) ([fb6a246](https://github.com/lithic-com/lithic-node/commit/fb6a246d73643acabca62f18560e2e654c879fed))

## 0.87.0 (2024-11-21)

Full Changelog: [v0.86.0...v0.87.0](https://github.com/lithic-com/lithic-node/compare/v0.86.0...v0.87.0)

### Features

* **api:** adds PrimeRates API ([#566](https://github.com/lithic-com/lithic-node/issues/566)) ([70adc94](https://github.com/lithic-com/lithic-node/commit/70adc94216a48b88097e4a93b9c1812bd9fe1a24))


### Bug Fixes

* **docs:** add missing await to pagination example ([#568](https://github.com/lithic-com/lithic-node/issues/568)) ([5caff62](https://github.com/lithic-com/lithic-node/commit/5caff62cf264c0d083e300600183698094d4c101))
* **internal:** add back CP ([8ea9e95](https://github.com/lithic-com/lithic-node/commit/8ea9e95a37d98a9bf0ce77982a23796a989e6de2))


### Chores

* **api:** add business_account_token param for listing Balances ([#564](https://github.com/lithic-com/lithic-node/issues/564)) ([88e2d76](https://github.com/lithic-com/lithic-node/commit/88e2d7698e7aa5984761f301ec10192952491574))
* **api:** adds replacement_account_token to Card create parameters ([#562](https://github.com/lithic-com/lithic-node/issues/562)) ([fe79fcf](https://github.com/lithic-com/lithic-node/commit/fe79fcf4370c47c726960e36369311e2859efe61))
* **client:** drop unused devDependency ([#569](https://github.com/lithic-com/lithic-node/issues/569)) ([101ac75](https://github.com/lithic-com/lithic-node/commit/101ac7570706f99336a010e51e71d2e254e635b7))
* **internal:** use reexports not destructuring ([#565](https://github.com/lithic-com/lithic-node/issues/565)) ([65e4f11](https://github.com/lithic-com/lithic-node/commit/65e4f11f83508c5b2da37beab74b435fa987089c))
* remove redundant word in comment ([#573](https://github.com/lithic-com/lithic-node/issues/573)) ([d0e1158](https://github.com/lithic-com/lithic-node/commit/d0e1158d47cb99fda3fa1c73c0b7e4c6007c1960))
* **tests:** limit array example length ([#570](https://github.com/lithic-com/lithic-node/issues/570)) ([f514713](https://github.com/lithic-com/lithic-node/commit/f5147136ff8168f5958d9a5eb54ece922b0882d7))


### Documentation

* remove suggestion to use `npm` call out ([#571](https://github.com/lithic-com/lithic-node/issues/571)) ([1ffb063](https://github.com/lithic-com/lithic-node/commit/1ffb0638814b964a60be0ff745f51dcbc79b42f0))

## 0.86.0 (2024-11-06)

Full Changelog: [v0.85.2...v0.86.0](https://github.com/lithic-com/lithic-node/compare/v0.85.2...v0.86.0)

### ⚠ BREAKING CHANGES

* **api:** removes AuthRules V1 ([#556](https://github.com/lithic-com/lithic-node/issues/556))

### Features

* **api:** removes AuthRules V1 ([#556](https://github.com/lithic-com/lithic-node/issues/556)) ([87e185b](https://github.com/lithic-com/lithic-node/commit/87e185bc1f667c73d28b5d6e7c509b11343b056a))


### Bug Fixes

* don't require deno to run build-deno ([#555](https://github.com/lithic-com/lithic-node/issues/555)) ([9ced303](https://github.com/lithic-com/lithic-node/commit/9ced303a800d5fe91f71e22b4c059d0d1b08e573))


### Chores

* remove unused build-deno condition ([#553](https://github.com/lithic-com/lithic-node/issues/553)) ([5c9c48b](https://github.com/lithic-com/lithic-node/commit/5c9c48bc04c677b8866874c98ebb8dfe897f9e41))

## 0.85.2 (2024-11-06)

Full Changelog: [v0.85.1...v0.85.2](https://github.com/lithic-com/lithic-node/compare/v0.85.1...v0.85.2)

### Bug Fixes

* **internal:** update http method for chargeoff ([5601cba](https://github.com/lithic-com/lithic-node/commit/5601cba4e278af6d3459460636c63fc08f6392f7))

## 0.85.1 (2024-11-06)

Full Changelog: [v0.85.0...v0.85.1](https://github.com/lithic-com/lithic-node/compare/v0.85.0...v0.85.1)

### Bug Fixes

* **internal:** remove deprecated auth rules ([#557](https://github.com/lithic-com/lithic-node/issues/557)) ([2e17174](https://github.com/lithic-com/lithic-node/commit/2e171747f81124c054309ef62d30b5eae2d02bf7))


### Chores

* **api:** adds `charge_off` functionality to FinancialAccounts ([#550](https://github.com/lithic-com/lithic-node/issues/550)) ([46bca63](https://github.com/lithic-com/lithic-node/commit/46bca637f3864b6b58331cbeb73f1b7ee133253f))
* **docs:** updates to documentation for V2 AuthRules ([#548](https://github.com/lithic-com/lithic-node/issues/548)) ([d7f23b4](https://github.com/lithic-com/lithic-node/commit/d7f23b4451551cf9dd2f14665ce9313bb4d04ae3))


### Refactors

* use type imports for type-only imports ([#551](https://github.com/lithic-com/lithic-node/issues/551)) ([68200ff](https://github.com/lithic-com/lithic-node/commit/68200ff491fe337d28ba4c7ca7df0f66cb7658dd))

## 0.85.0 (2024-10-28)

Full Changelog: [v0.84.1...v0.85.0](https://github.com/lithic-com/lithic-node/compare/v0.84.1...v0.85.0)

### Features

* **api:** updates ([#546](https://github.com/lithic-com/lithic-node/issues/546)) ([cd87aef](https://github.com/lithic-com/lithic-node/commit/cd87aefb833675d972ae5937f72c14de9acbd214))

## 0.84.1 (2024-10-28)

Full Changelog: [v0.84.0...v0.84.1](https://github.com/lithic-com/lithic-node/compare/v0.84.0...v0.84.1)

### Bug Fixes

* **internal:** support pnpm git installs ([#545](https://github.com/lithic-com/lithic-node/issues/545)) ([22c93bf](https://github.com/lithic-com/lithic-node/commit/22c93bfa8ae09ae9f8c0a8dd56011f545ab68e5d))


### Chores

* **api:** add `PIN_BLOCKED` to `detailed_results` property on Event ([#538](https://github.com/lithic-com/lithic-node/issues/538)) ([0c6c096](https://github.com/lithic-com/lithic-node/commit/0c6c09661be887eee12ac3b61a2a58e9cd0057aa))
* **api:** adds new result types to Transactions and Events ([#540](https://github.com/lithic-com/lithic-node/issues/540)) ([b98cb38](https://github.com/lithic-com/lithic-node/commit/b98cb386a95176d7504accf9f129e3600f118d1d))


### Documentation

* **readme:** minor typo fixes ([#544](https://github.com/lithic-com/lithic-node/issues/544)) ([eca7b13](https://github.com/lithic-com/lithic-node/commit/eca7b13e69ff9563d5f6a59106fb4dc90a0ca955))

## 0.84.0 (2024-10-23)

Full Changelog: [v0.83.0...v0.84.0](https://github.com/lithic-com/lithic-node/compare/v0.83.0...v0.84.0)

### Features

* **api:** add `interest_details` properties to LoanTapes ([#537](https://github.com/lithic-com/lithic-node/issues/537)) ([b88c87b](https://github.com/lithic-com/lithic-node/commit/b88c87bf19e70efbbb732861bc920caffb712f2c))


### Chores

* **internal:** bumps eslint and related dependencies ([#535](https://github.com/lithic-com/lithic-node/issues/535)) ([10697ee](https://github.com/lithic-com/lithic-node/commit/10697ee8de07de203d58d1e22f891fdce53ae361))

## 0.83.0 (2024-10-22)

Full Changelog: [v0.82.1...v0.83.0](https://github.com/lithic-com/lithic-node/compare/v0.82.1...v0.83.0)

### Features

* **api:** removes `transfer_transaction.created` webhook and updates to VerificationApplication ([#533](https://github.com/lithic-com/lithic-node/issues/533)) ([3309d40](https://github.com/lithic-com/lithic-node/commit/3309d4068eb5df876887488a776f4e844c371c8a))

## 0.82.1 (2024-10-18)

Full Changelog: [v0.82.0...v0.82.1](https://github.com/lithic-com/lithic-node/compare/v0.82.0...v0.82.1)

### Bug Fixes

* **client:** respect x-stainless-retry-count default headers ([#531](https://github.com/lithic-com/lithic-node/issues/531)) ([03da719](https://github.com/lithic-com/lithic-node/commit/03da719c5161cf9eb2e5ff221550bef9ad7c872f))

## 0.82.0 (2024-10-11)

Full Changelog: [v0.81.0...v0.82.0](https://github.com/lithic-com/lithic-node/compare/v0.81.0...v0.82.0)

### Features

* **api:** updates to documentation and addition of new 3DS simulation methods ([#529](https://github.com/lithic-com/lithic-node/issues/529)) ([055cc6b](https://github.com/lithic-com/lithic-node/commit/055cc6b27804631bd433cff8d2d9be4066710e52))

## 0.81.0 (2024-10-09)

Full Changelog: [v0.80.0...v0.81.0](https://github.com/lithic-com/lithic-node/compare/v0.80.0...v0.81.0)

### Features

* **api:** small updates to Documents, AccountHolders and LoanTapes ([#528](https://github.com/lithic-com/lithic-node/issues/528)) ([f06f232](https://github.com/lithic-com/lithic-node/commit/f06f2323a3b988aea43c60302267ffcfb7c58e3b))


### Chores

* **api:** small updates to verification addresses and Statement and LoanTape fields ([#525](https://github.com/lithic-com/lithic-node/issues/525)) ([d57c1c0](https://github.com/lithic-com/lithic-node/commit/d57c1c0e50ce7cbdc2c1916b4a897bdbb8776d79))
* **internal:** pass props through internal parser ([#527](https://github.com/lithic-com/lithic-node/issues/527)) ([fdd8e77](https://github.com/lithic-com/lithic-node/commit/fdd8e77bc9e70c5c6a8598551fe67f33ade290bf))

## 0.80.0 (2024-10-01)

Full Changelog: [v0.79.0...v0.80.0](https://github.com/lithic-com/lithic-node/compare/v0.79.0...v0.80.0)

### Features

* **api:** rename `loan_tape_response.statement_balance` to `previous_statement_balance` ([#524](https://github.com/lithic-com/lithic-node/issues/524)) ([650551b](https://github.com/lithic-com/lithic-node/commit/650551b429bed76f82bbdef4aacb37303ae70025))


### Documentation

* improve and reference contributing documentation ([#522](https://github.com/lithic-com/lithic-node/issues/522)) ([43e48d4](https://github.com/lithic-com/lithic-node/commit/43e48d4a7283a015cb192c1452ac720f820a187c))

## 0.79.0 (2024-10-01)

Full Changelog: [v0.78.0...v0.79.0](https://github.com/lithic-com/lithic-node/compare/v0.78.0...v0.79.0)

### Features

* **api:** add Management Operations and Loan Tapes API ([#520](https://github.com/lithic-com/lithic-node/issues/520)) ([3b580ca](https://github.com/lithic-com/lithic-node/commit/3b580ca2453b928b5a1b5192699f73b2cfad2f4f))

## 0.78.0 (2024-09-25)

Full Changelog: [v0.77.0...v0.78.0](https://github.com/lithic-com/lithic-node/compare/v0.77.0...v0.78.0)

### Features

* **api:** adds endpoint for migrating auth rules from v1 to V2. marks v1 auth rules as deprecated ([#519](https://github.com/lithic-com/lithic-node/issues/519)) ([8a95ae6](https://github.com/lithic-com/lithic-node/commit/8a95ae6d2d600ffcac4dc9e98fa9ef25b1af3aa0))
* **client:** allow overriding retry count header ([#517](https://github.com/lithic-com/lithic-node/issues/517)) ([4e7a73e](https://github.com/lithic-com/lithic-node/commit/4e7a73ecda93ecc0f0ddbf2fb788e4b1b1ca3f7a))

## 0.77.0 (2024-09-24)

Full Changelog: [v0.76.0...v0.77.0](https://github.com/lithic-com/lithic-node/compare/v0.76.0...v0.77.0)

### Features

* **api:** add `ACCOUNT_DELINQUENT` to `detailed_results` enum ([#515](https://github.com/lithic-com/lithic-node/issues/515)) ([1400f1f](https://github.com/lithic-com/lithic-node/commit/1400f1feac8ece0760b455aad86171b3bc2d73b6))

## 0.76.0 (2024-09-23)

Full Changelog: [v0.75.0...v0.76.0](https://github.com/lithic-com/lithic-node/compare/v0.75.0...v0.76.0)

### Features

* **api:** add `canceled` to `transaction_status` enum values ([#513](https://github.com/lithic-com/lithic-node/issues/513)) ([9539406](https://github.com/lithic-com/lithic-node/commit/9539406b2b515a9cfd0560be7c418bd6b5dc07a1))

## 0.75.0 (2024-09-20)

Full Changelog: [v0.74.2...v0.75.0](https://github.com/lithic-com/lithic-node/compare/v0.74.2...v0.75.0)

### ⚠ BREAKING CHANGES

* **api:** update model `FinancialAccount` ([#511](https://github.com/lithic-com/lithic-node/issues/511))

### Features

* **api:** update model `FinancialAccount` ([#511](https://github.com/lithic-com/lithic-node/issues/511)) ([ffac436](https://github.com/lithic-com/lithic-node/commit/ffac436038b29454a7b5991dc5eb4ad2c0d1e778))
* **client:** send retry count header ([#509](https://github.com/lithic-com/lithic-node/issues/509)) ([bdb0030](https://github.com/lithic-com/lithic-node/commit/bdb0030a01b3b7a4a879a9287c1c374f86f35528))

## 0.74.2 (2024-09-18)

Full Changelog: [v0.74.1...v0.74.2](https://github.com/lithic-com/lithic-node/compare/v0.74.1...v0.74.2)

### Chores

* **format:** run formatter ([ef238ee](https://github.com/lithic-com/lithic-node/commit/ef238eeadcfc609b5f8db4c6e9f34bc90c1cf1b9))
* **internal:** specify API version for each endpoints instead of hardcoded in base URLs ([#505](https://github.com/lithic-com/lithic-node/issues/505)) ([5d80552](https://github.com/lithic-com/lithic-node/commit/5d805529f2e7f1088f5d11063c1680fec42ec169))
* **tests:** fix getEmbedURL to specify /v1/ prefix ([67316ad](https://github.com/lithic-com/lithic-node/commit/67316adbc8d64ab686599ef7686423ca405fef94))

## 0.74.1 (2024-09-18)

Full Changelog: [v0.74.0...v0.74.1](https://github.com/lithic-com/lithic-node/compare/v0.74.0...v0.74.1)

### Bug Fixes

* **types:** remove leftover polyfill usage ([#506](https://github.com/lithic-com/lithic-node/issues/506)) ([b6d4ce1](https://github.com/lithic-com/lithic-node/commit/b6d4ce13b364344ff7878d33a74bd3af5a6eca74))

## 0.74.0 (2024-09-17)

Full Changelog: [v0.73.0...v0.74.0](https://github.com/lithic-com/lithic-node/compare/v0.73.0...v0.74.0)

### ⚠ BREAKING CHANGES

* **api:** updates book transfer status, updates to transactions, add currency model ([#503](https://github.com/lithic-com/lithic-node/issues/503))

### Features

* **api:** updates book transfer status, updates to transactions, add currency model ([#503](https://github.com/lithic-com/lithic-node/issues/503)) ([522d456](https://github.com/lithic-com/lithic-node/commit/522d456fe36e981f0f450b32fb377edbb522c2fe))

## 0.73.0 (2024-09-17)

Full Changelog: [v0.72.0...v0.73.0](https://github.com/lithic-com/lithic-node/compare/v0.72.0...v0.73.0)

### Features

* **api:** add tier and state to financial_accounts ([#497](https://github.com/lithic-com/lithic-node/issues/497)) ([29d5618](https://github.com/lithic-com/lithic-node/commit/29d5618234c2cf297ec391459afa3c0262cd27fe))


### Bug Fixes

* **errors:** pass message through to APIConnectionError ([#498](https://github.com/lithic-com/lithic-node/issues/498)) ([812b111](https://github.com/lithic-com/lithic-node/commit/812b111bcd0986ee17ebc5a5cde3ba0f6e9223cd))
* **uploads:** avoid making redundant memory copies ([#496](https://github.com/lithic-com/lithic-node/issues/496)) ([e0ec98a](https://github.com/lithic-com/lithic-node/commit/e0ec98a5bc6b487d40bf78eb036dca08172d9101))


### Chores

* better object fallback behaviour for casting errors ([#499](https://github.com/lithic-com/lithic-node/issues/499)) ([8867602](https://github.com/lithic-com/lithic-node/commit/8867602fc4f3f819eb81557f11a046db0a03b65e))
* **docs:** update description for postal codes ([#495](https://github.com/lithic-com/lithic-node/issues/495)) ([2bbbe34](https://github.com/lithic-com/lithic-node/commit/2bbbe340a103d69b046f20b9998f864a7ea75ae2))
* **internal:** dependency updates ([#491](https://github.com/lithic-com/lithic-node/issues/491)) ([eb7a0f8](https://github.com/lithic-com/lithic-node/commit/eb7a0f8767733aa1aa962734c87da77498d82b99))
* **internal:** minor bump qs version ([#493](https://github.com/lithic-com/lithic-node/issues/493)) ([511d105](https://github.com/lithic-com/lithic-node/commit/511d1059eb28106306d9cfe6dd224278ae78d97b))


### Documentation

* update CONTRIBUTING.md ([#500](https://github.com/lithic-com/lithic-node/issues/500)) ([f90fce5](https://github.com/lithic-com/lithic-node/commit/f90fce5c3fba1ddf83bbdf3a70db5ba9348556f5))

## 0.72.0 (2024-09-03)

Full Changelog: [v0.71.1...v0.72.0](https://github.com/lithic-com/lithic-node/compare/v0.71.1...v0.72.0)

### Features

* **api:** declare AccountHolderBusinessResponse and remove entity_token from BusinessEntity ([#489](https://github.com/lithic-com/lithic-node/issues/489)) ([765f3b6](https://github.com/lithic-com/lithic-node/commit/765f3b68a7e4430316780fd283c7453e5e591774))

## 0.71.1 (2024-09-03)

Full Changelog: [v0.71.0...v0.71.1](https://github.com/lithic-com/lithic-node/compare/v0.71.0...v0.71.1)

### Bug Fixes

* **client:** correct File construction from node-fetch Responses ([#488](https://github.com/lithic-com/lithic-node/issues/488)) ([0163389](https://github.com/lithic-com/lithic-node/commit/01633897b76b795b17e9bde96d6979298c50fe45))


### Chores

* **ci:** install deps via ./script/bootstrap ([#486](https://github.com/lithic-com/lithic-node/issues/486)) ([1f4f01b](https://github.com/lithic-com/lithic-node/commit/1f4f01b202baf0167ed57065996fc9c65c47c5ac))

## 0.71.0 (2024-08-29)

Full Changelog: [v0.70.0...v0.71.0](https://github.com/lithic-com/lithic-node/compare/v0.70.0...v0.71.0)

### ⚠ BREAKING CHANGES

* **api:** add shared model Document ([#485](https://github.com/lithic-com/lithic-node/issues/485))

### Features

* **api:** add shared model Document ([#485](https://github.com/lithic-com/lithic-node/issues/485)) ([0d0bc29](https://github.com/lithic-com/lithic-node/commit/0d0bc2931e056fad4fe558d462849fb31a633931))


### Chores

* run tsc as part of lint script ([#483](https://github.com/lithic-com/lithic-node/issues/483)) ([fd80a03](https://github.com/lithic-com/lithic-node/commit/fd80a039eb8f219e3dd78fba28c5f916231d3009))

## 0.70.0 (2024-08-28)

Full Changelog: [v0.69.0...v0.70.0](https://github.com/lithic-com/lithic-node/compare/v0.69.0...v0.70.0)

### Features

* **api:** add 'pin status' and 'pending_commands' to Card model ([#482](https://github.com/lithic-com/lithic-node/issues/482)) ([8282171](https://github.com/lithic-com/lithic-node/commit/82821719251b1ffe7942076238e0e5d799bae934))


### Chores

* **ci:** check for build errors ([#481](https://github.com/lithic-com/lithic-node/issues/481)) ([66376d3](https://github.com/lithic-com/lithic-node/commit/66376d3c0b6fced8c1ffa1cb89981562ea5f357f))
* **docs:** minor edits ([#479](https://github.com/lithic-com/lithic-node/issues/479)) ([caa24b7](https://github.com/lithic-com/lithic-node/commit/caa24b79acc744edfdcc767618fa685ab475f773))

## 0.69.0 (2024-08-23)

Full Changelog: [v0.68.0...v0.69.0](https://github.com/lithic-com/lithic-node/compare/v0.68.0...v0.69.0)

### Features

* **api:** add endpoints and webhooks for 3DS challenge decisions and challenges ([#477](https://github.com/lithic-com/lithic-node/issues/477)) ([63acaa2](https://github.com/lithic-com/lithic-node/commit/63acaa28d36340184aabfe1ff7fb8ec427c69360))

## 0.68.0 (2024-08-23)

Full Changelog: [v0.67.0...v0.68.0](https://github.com/lithic-com/lithic-node/compare/v0.67.0...v0.68.0)

### Features

* **api:** new book_transfer_transaction events and Settlement Report field deprecations ([#476](https://github.com/lithic-com/lithic-node/issues/476)) ([59433ae](https://github.com/lithic-com/lithic-node/commit/59433aefe8fc6456594d340e3fdb4555af416dbe))


### Chores

* minor dependency version bump ([#474](https://github.com/lithic-com/lithic-node/issues/474)) ([88b82ff](https://github.com/lithic-com/lithic-node/commit/88b82ffcc2738c5d79a6aa44a7073b5061a9a8be))

## 0.67.0 (2024-08-20)

Full Changelog: [v0.66.0...v0.67.0](https://github.com/lithic-com/lithic-node/compare/v0.66.0...v0.67.0)

### Features

* **api:** add property `next_payment_end_date` and `next_payment_due_date` to Statement model ([#473](https://github.com/lithic-com/lithic-node/issues/473)) ([26e6d5c](https://github.com/lithic-com/lithic-node/commit/26e6d5cc2728a57afab2135bec1723868d46e4d6))


### Chores

* **docs:** update state description on Card ([#471](https://github.com/lithic-com/lithic-node/issues/471)) ([f83f736](https://github.com/lithic-com/lithic-node/commit/f83f736797c4ab7ade13fc616ff3cb18fb9c0c57))

## 0.66.0 (2024-08-16)

Full Changelog: [v0.65.0...v0.66.0](https://github.com/lithic-com/lithic-node/compare/v0.65.0...v0.66.0)

### Features

* **api:** add StatementListParams property include_initial_statements ([#469](https://github.com/lithic-com/lithic-node/issues/469)) ([baed4f7](https://github.com/lithic-com/lithic-node/commit/baed4f7e9537e6aa2e576140d5fd1efd1b58fef0))

## 0.65.0 (2024-08-14)

Full Changelog: [v0.64.0...v0.65.0](https://github.com/lithic-com/lithic-node/compare/v0.64.0...v0.65.0)

### Features

* **api:** add SettlementReport property `is_complete` ([#468](https://github.com/lithic-com/lithic-node/issues/468)) ([ca467da](https://github.com/lithic-com/lithic-node/commit/ca467da7ddeb4cd77bfff7b1d8ae207774f1ea12))


### Chores

* **examples:** minor formatting changes ([#466](https://github.com/lithic-com/lithic-node/issues/466)) ([670627c](https://github.com/lithic-com/lithic-node/commit/670627c376aaa46f6ae89598ed6586c90f1dd71f))

## 0.64.0 (2024-08-12)

Full Changelog: [v0.63.0...v0.64.0](https://github.com/lithic-com/lithic-node/compare/v0.63.0...v0.64.0)

### Features

* **api:** add property `Account.cardholder_currency` ([#465](https://github.com/lithic-com/lithic-node/issues/465)) ([efca457](https://github.com/lithic-com/lithic-node/commit/efca45758dd739e5b40586ca11642988127d774e))
* **api:** add property `Card.cardholder_currency` ([efca457](https://github.com/lithic-com/lithic-node/commit/efca45758dd739e5b40586ca11642988127d774e))
* **api:** add property `CardProgram.cardholder_currency` ([efca457](https://github.com/lithic-com/lithic-node/commit/efca45758dd739e5b40586ca11642988127d774e))
* **api:** add property `CardProgram.settlement_currencies` ([efca457](https://github.com/lithic-com/lithic-node/commit/efca45758dd739e5b40586ca11642988127d774e))


### Chores

* **ci:** bump prism mock server version ([#463](https://github.com/lithic-com/lithic-node/issues/463)) ([8cea176](https://github.com/lithic-com/lithic-node/commit/8cea1761f31fa71fd661f295a119b5ff9730d68f))

## 0.63.0 (2024-08-09)

Full Changelog: [v0.62.0...v0.63.0](https://github.com/lithic-com/lithic-node/compare/v0.62.0...v0.63.0)

### ⚠ BREAKING CHANGES

* **api:** rename property 'FinancialAccounts.Statement.AccountStanding.state' to 'period_state' ([#461](https://github.com/lithic-com/lithic-node/issues/461))

### Features

* **api:** add event type 'card.reissued' ([#456](https://github.com/lithic-com/lithic-node/issues/456)) ([171491e](https://github.com/lithic-com/lithic-node/commit/171491e5361fe889769f4ccd5cc93d6fd5fdcfdb))
* **api:** add methods to simulate enrollment review and enrollment document review ([#458](https://github.com/lithic-com/lithic-node/issues/458)) ([a944668](https://github.com/lithic-com/lithic-node/commit/a9446682d3deec78bb8116fff4a2de3c2785fb03))
* **api:** rename property 'FinancialAccounts.Statement.AccountStanding.state' to 'period_state' ([#461](https://github.com/lithic-com/lithic-node/issues/461)) ([216cd59](https://github.com/lithic-com/lithic-node/commit/216cd59cfa4535d17d6af77309b142cac1e24126))


### Chores

* **internal:** updates ([#460](https://github.com/lithic-com/lithic-node/issues/460)) ([55b045d](https://github.com/lithic-com/lithic-node/commit/55b045d64eda14e2dee2b9f1b527e2af23bceea2))

## 0.62.0 (2024-08-05)

Full Changelog: [v0.61.3...v0.62.0](https://github.com/lithic-com/lithic-node/compare/v0.61.3...v0.62.0)

### Features

* **api:** add event type 'statements.created' ([#454](https://github.com/lithic-com/lithic-node/issues/454)) ([43b66a1](https://github.com/lithic-com/lithic-node/commit/43b66a145e2309d5f90885217d6ce4794728f7a0))

## 0.61.3 (2024-08-02)

Full Changelog: [v0.61.2...v0.61.3](https://github.com/lithic-com/lithic-node/compare/v0.61.2...v0.61.3)

### Chores

* **ci:** run transactions example ([#452](https://github.com/lithic-com/lithic-node/issues/452)) ([f6e89ab](https://github.com/lithic-com/lithic-node/commit/f6e89aba187c1325d336f08c72e67bca99419bce))

## 0.61.2 (2024-07-31)

Full Changelog: [v0.61.1...v0.61.2](https://github.com/lithic-com/lithic-node/compare/v0.61.1...v0.61.2)

### Chores

* **ci:** correctly tag pre-release npm packages ([#450](https://github.com/lithic-com/lithic-node/issues/450)) ([065ff64](https://github.com/lithic-com/lithic-node/commit/065ff64dff498208492894b2039e2bce593a4fa4))
* **docs:** fix incorrect client var names ([ebd3519](https://github.com/lithic-com/lithic-node/commit/ebd351992a98ee693b9d1de26c27e94f45bf9676))
* **internal:** add constant for default timeout ([#449](https://github.com/lithic-com/lithic-node/issues/449)) ([140a01e](https://github.com/lithic-com/lithic-node/commit/140a01ec7636b017dac39e4f90c45c490fb2dec1))

## 0.61.1 (2024-07-25)

Full Changelog: [v0.61.0...v0.61.1](https://github.com/lithic-com/lithic-node/compare/v0.61.0...v0.61.1)

### Bug Fixes

* **compat:** remove ReadableStream polyfill redundant since node v16 ([#442](https://github.com/lithic-com/lithic-node/issues/442)) ([e09eb97](https://github.com/lithic-com/lithic-node/commit/e09eb97a7c24814aa883ac8b758bb1c3e36d4a21))

## 0.61.0 (2024-07-23)

Full Changelog: [v0.60.0...v0.61.0](https://github.com/lithic-com/lithic-node/compare/v0.60.0...v0.61.0)

### ⚠ BREAKING CHANGES

* **api:** deprecate 'auth rule token' in 'card' and 'account holder' models ([#441](https://github.com/lithic-com/lithic-node/issues/441))

### Features

* **api:** deprecate 'auth rule token' in 'card' and 'account holder' models ([#441](https://github.com/lithic-com/lithic-node/issues/441)) ([9691937](https://github.com/lithic-com/lithic-node/commit/9691937282109dbd4dbd139d749c343343463b84))


### Chores

* **tests:** update prism version ([#439](https://github.com/lithic-com/lithic-node/issues/439)) ([7f7e93f](https://github.com/lithic-com/lithic-node/commit/7f7e93f4bdb026a5051e6ee4d15c03ef77a941f0))

## 0.60.0 (2024-07-19)

Full Changelog: [v0.59.0...v0.60.0](https://github.com/lithic-com/lithic-node/compare/v0.59.0...v0.60.0)

### Features

* **api:** add method to retrieve a transaction's enhanced commercial data ([#438](https://github.com/lithic-com/lithic-node/issues/438)) ([17f3900](https://github.com/lithic-com/lithic-node/commit/17f39000b7c42b6efa2aeed4bfecdc17d39e349e))


### Chores

* **ci:** limit release doctor target branches ([#437](https://github.com/lithic-com/lithic-node/issues/437)) ([668b387](https://github.com/lithic-com/lithic-node/commit/668b387bc45cb129baa8fcf954216f2c1a6b3e35))
* **docs:** use client instead of package name in Node examples ([#435](https://github.com/lithic-com/lithic-node/issues/435)) ([8b79aa7](https://github.com/lithic-com/lithic-node/commit/8b79aa79a93f85892391044a7edc55176fa6a02a))

## 0.59.0 (2024-07-17)

Full Changelog: [v0.58.0...v0.59.0](https://github.com/lithic-com/lithic-node/compare/v0.58.0...v0.59.0)

### Features

* **api:** updates ([#434](https://github.com/lithic-com/lithic-node/issues/434)) ([c4a84f5](https://github.com/lithic-com/lithic-node/commit/c4a84f50ea520b8ae0badaf4e0484ce81020136c))


### Chores

* **docs:** mention support of web browser runtimes ([#433](https://github.com/lithic-com/lithic-node/issues/433)) ([9066fb8](https://github.com/lithic-com/lithic-node/commit/9066fb820b43c91b81e52dc450d87f9a37f8486b))
* **docs:** minor update to formatting of API link in README ([#431](https://github.com/lithic-com/lithic-node/issues/431)) ([e29b335](https://github.com/lithic-com/lithic-node/commit/e29b3351bed33faf5ea2428a1da7968e3e1fcecd))

## 0.58.0 (2024-07-11)

Full Changelog: [v0.57.1...v0.58.0](https://github.com/lithic-com/lithic-node/compare/v0.57.1...v0.58.0)

### ⚠ BREAKING CHANGES

* **api:** param 'financial_account_token' for 'externalBankAccounts.create()' is now required ([#429](https://github.com/lithic-com/lithic-node/issues/429))

### Features

* **api:** param 'financial_account_token' for 'externalBankAccounts.create()' is now required ([#429](https://github.com/lithic-com/lithic-node/issues/429)) ([6e6d493](https://github.com/lithic-com/lithic-node/commit/6e6d493d43f412cb2c781e71e7b3ac7d0ffcbbb8))

## 0.57.1 (2024-07-11)

Full Changelog: [v0.57.0...v0.57.1](https://github.com/lithic-com/lithic-node/compare/v0.57.0...v0.57.1)

### Chores

* **ci:** also run workflows for PRs targeting `next` ([#427](https://github.com/lithic-com/lithic-node/issues/427)) ([b9a08fc](https://github.com/lithic-com/lithic-node/commit/b9a08fc25a69f44563a0aeb9c17bc4e75647515c))
* gitignore test server logs ([#426](https://github.com/lithic-com/lithic-node/issues/426)) ([d26c312](https://github.com/lithic-com/lithic-node/commit/d26c3121f3189567c74729db09ebf162d6451c2f))
* **internal:** minor reformatting ([#423](https://github.com/lithic-com/lithic-node/issues/423)) ([54710b1](https://github.com/lithic-com/lithic-node/commit/54710b10678613d60584c8918bc16e78afa61ed9))


### Documentation

* **examples:** update example values ([#428](https://github.com/lithic-com/lithic-node/issues/428)) ([7675cc8](https://github.com/lithic-com/lithic-node/commit/7675cc86cbbef1d2f3863980ffff70652391285c))

## 0.57.0 (2024-06-21)

Full Changelog: [v0.56.0...v0.57.0](https://github.com/lithic-com/lithic-node/compare/v0.56.0...v0.57.0)

### ⚠ BREAKING CHANGES

* **api:** remove unused event type 'statement.created'
* **api:** remove unused business account type
* **api:** remove unused embed request params type
* **api:** updates ([#421](https://github.com/lithic-com/lithic-node/issues/421))

### Features

* **api:** add 'reverse' method for book transfers ([7be7b26](https://github.com/lithic-com/lithic-node/commit/7be7b2643916c2802e4a50152001689bc6399eac))
* **api:** add field 'trace numbers' to payment method attribute model ([7be7b26](https://github.com/lithic-com/lithic-node/commit/7be7b2643916c2802e4a50152001689bc6399eac))
* **api:** remove unused business account type ([7be7b26](https://github.com/lithic-com/lithic-node/commit/7be7b2643916c2802e4a50152001689bc6399eac))
* **api:** remove unused embed request params type ([7be7b26](https://github.com/lithic-com/lithic-node/commit/7be7b2643916c2802e4a50152001689bc6399eac))
* **api:** remove unused event type 'statement.created' ([7be7b26](https://github.com/lithic-com/lithic-node/commit/7be7b2643916c2802e4a50152001689bc6399eac))
* **api:** updates ([#421](https://github.com/lithic-com/lithic-node/issues/421)) ([7be7b26](https://github.com/lithic-com/lithic-node/commit/7be7b2643916c2802e4a50152001689bc6399eac))

## 0.56.0 (2024-06-12)

Full Changelog: [v0.55.0...v0.56.0](https://github.com/lithic-com/lithic-node/compare/v0.55.0...v0.56.0)

### Features

* **api:** updates ([#420](https://github.com/lithic-com/lithic-node/issues/420)) ([4fc3a79](https://github.com/lithic-com/lithic-node/commit/4fc3a79f0cfb3db0ba95bbfc4d928ab2254c9cc1))
* support `application/octet-stream` request bodies ([#418](https://github.com/lithic-com/lithic-node/issues/418)) ([2bde2bf](https://github.com/lithic-com/lithic-node/commit/2bde2bf1ddf281354af4b9440cd60efefeba19b0))

## 0.55.0 (2024-06-05)

Full Changelog: [v0.54.1...v0.55.0](https://github.com/lithic-com/lithic-node/compare/v0.54.1...v0.55.0)

### ⚠ BREAKING CHANGES

* **api:** remove some endpoints and other API updates ([#416](https://github.com/lithic-com/lithic-node/issues/416))

### Features

* **api:** remove some endpoints and other API updates ([#416](https://github.com/lithic-com/lithic-node/issues/416)) ([9d0c5ef](https://github.com/lithic-com/lithic-node/commit/9d0c5efa3852fa189d3de49d12e5a812bed712ac))

## 0.54.1 (2024-05-31)

Full Changelog: [v0.54.0...v0.54.1](https://github.com/lithic-com/lithic-node/compare/v0.54.0...v0.54.1)

### Bug Fixes

* allow git imports for pnpm ([#414](https://github.com/lithic-com/lithic-node/issues/414)) ([0676f77](https://github.com/lithic-com/lithic-node/commit/0676f77d8f7cf8a084790ba08e7c8be770a9a38f))

## 0.54.0 (2024-05-30)

Full Changelog: [v0.53.0...v0.54.0](https://github.com/lithic-com/lithic-node/compare/v0.53.0...v0.54.0)

### Features

* **api:** update detailed_results enum values ([#412](https://github.com/lithic-com/lithic-node/issues/412)) ([80f89e0](https://github.com/lithic-com/lithic-node/commit/80f89e054d1573bc20595f986dc765a32220aab1))

## 0.53.0 (2024-05-29)

Full Changelog: [v0.52.0...v0.53.0](https://github.com/lithic-com/lithic-node/compare/v0.52.0...v0.53.0)

### Features

* **api:** add simulate_receipt and simulate_action endpoints ([#410](https://github.com/lithic-com/lithic-node/issues/410)) ([80cf1d6](https://github.com/lithic-com/lithic-node/commit/80cf1d6b1c940690af18d6060998d74534baf0e7))

## 0.52.0 (2024-05-29)

Full Changelog: [v0.51.2...v0.52.0](https://github.com/lithic-com/lithic-node/compare/v0.51.2...v0.52.0)

### Features

* **api:** updates ([#409](https://github.com/lithic-com/lithic-node/issues/409)) ([c64e290](https://github.com/lithic-com/lithic-node/commit/c64e290623a68474a8a6cec7e9f10c5536237170))


### Chores

* **client:** update unset params headers handling ([#407](https://github.com/lithic-com/lithic-node/issues/407)) ([76d6a54](https://github.com/lithic-com/lithic-node/commit/76d6a547106fe01c10d3d4a66efb4665c2aa89ee))
* **internal:** add slightly better logging to scripts ([#404](https://github.com/lithic-com/lithic-node/issues/404)) ([6248367](https://github.com/lithic-com/lithic-node/commit/6248367255670d47247334e0ae81303a4542b6df))
* **tests:** update some example values ([#406](https://github.com/lithic-com/lithic-node/issues/406)) ([d636a76](https://github.com/lithic-com/lithic-node/commit/d636a7646d4a0c0d58bd4d2f47fa3dad08ef6a76))


### Documentation

* **readme:** add bundle size badge ([#408](https://github.com/lithic-com/lithic-node/issues/408)) ([4838c01](https://github.com/lithic-com/lithic-node/commit/4838c018a772ee0d7bc9a105a2cc29468c77403c))


### Refactors

* change import paths to be relative ([#402](https://github.com/lithic-com/lithic-node/issues/402)) ([d36de3d](https://github.com/lithic-com/lithic-node/commit/d36de3d99c628269897d735d90db6e9c5d4c8483))

## 0.51.2 (2024-05-10)

Full Changelog: [v0.51.1...v0.51.2](https://github.com/lithic-com/lithic-node/compare/v0.51.1...v0.51.2)

### Bug Fixes

* remove lingering file ([83456da](https://github.com/lithic-com/lithic-node/commit/83456da9127e920b97a3b1648618e4e71017c44e))


### Chores

* **docs:** add SECURITY.md ([#400](https://github.com/lithic-com/lithic-node/issues/400)) ([3118c71](https://github.com/lithic-com/lithic-node/commit/3118c71109325a141966c6699f109455592f3237))

## 0.51.1 (2024-05-03)

Full Changelog: [v0.51.0...v0.51.1](https://github.com/lithic-com/lithic-node/compare/v0.51.0...v0.51.1)

### Bug Fixes

* **package:** revert recent client file change ([#394](https://github.com/lithic-com/lithic-node/issues/394)) ([824bf8d](https://github.com/lithic-com/lithic-node/commit/824bf8d6fb2768c539f47ec953743d0538b5d5c3))

## 0.51.0 (2024-05-02)

Full Changelog: [v0.50.0...v0.51.0](https://github.com/lithic-com/lithic-node/compare/v0.50.0...v0.51.0)

### Features

* **api:** changes to balance-related return types and other API changes ([#386](https://github.com/lithic-com/lithic-node/issues/386)) ([7d8bf1a](https://github.com/lithic-com/lithic-node/commit/7d8bf1a6241c884aea9ee9dddf7f1299788ea381))
* **api:** updates ([#391](https://github.com/lithic-com/lithic-node/issues/391)) ([c964452](https://github.com/lithic-com/lithic-node/commit/c964452dd3c339e9bf88d3be4f3ba8045146c8eb))


### Chores

* **internal:** add scripts/test and scripts/mock ([#387](https://github.com/lithic-com/lithic-node/issues/387)) ([98ca806](https://github.com/lithic-com/lithic-node/commit/98ca8066f1d3f22f504fbc1e842e69b87c2aa529))
* **internal:** add scripts/test, scripts/mock and add ci job ([#389](https://github.com/lithic-com/lithic-node/issues/389)) ([15735d8](https://github.com/lithic-com/lithic-node/commit/15735d82426a265d01a4a56c7bfb17f2b306a74f))
* **internal:** forward arguments in scripts/test ([#390](https://github.com/lithic-com/lithic-node/issues/390)) ([56e734f](https://github.com/lithic-com/lithic-node/commit/56e734f1257ad806ba755208b3bb3fab02ebfb54))
* **internal:** move client class to separate file ([#392](https://github.com/lithic-com/lithic-node/issues/392)) ([0f48e7f](https://github.com/lithic-com/lithic-node/commit/0f48e7f557a8bee54e3ae8016cde8062ec1d1a33))
* **internal:** refactor scripts ([#388](https://github.com/lithic-com/lithic-node/issues/388)) ([2c5a367](https://github.com/lithic-com/lithic-node/commit/2c5a3679b0d746a0b3a3361810f4cd53a98ba3de))
* **internal:** use actions/checkout@v4 for codeflow ([#384](https://github.com/lithic-com/lithic-node/issues/384)) ([c40b31d](https://github.com/lithic-com/lithic-node/commit/c40b31d999f7a97b4c0f4326042d1a5a4728b86e))

## 0.50.0 (2024-04-17)

Full Changelog: [v0.49.0...v0.50.0](https://github.com/lithic-com/lithic-node/compare/v0.49.0...v0.50.0)

### Features

* **api:** updates ([#377](https://github.com/lithic-com/lithic-node/issues/377)) ([2147eef](https://github.com/lithic-com/lithic-node/commit/2147eef48118e990aa026d1ea309fad05df9b268))
* **api:** updates ([#382](https://github.com/lithic-com/lithic-node/issues/382)) ([45b94f0](https://github.com/lithic-com/lithic-node/commit/45b94f02ac5f079710f416f2a0c313eb04562ee6))


### Chores

* **internal:** formatting ([#380](https://github.com/lithic-com/lithic-node/issues/380)) ([7fad7aa](https://github.com/lithic-com/lithic-node/commit/7fad7aa0c5742cad52dae8532741504c14b5aaf1))
* **internal:** update gitignore ([#379](https://github.com/lithic-com/lithic-node/issues/379)) ([458e748](https://github.com/lithic-com/lithic-node/commit/458e748194c9a54f746fe5d8f90152233d03a449))


### Build System

* configure UTF-8 locale in devcontainer ([#381](https://github.com/lithic-com/lithic-node/issues/381)) ([8ee3b5a](https://github.com/lithic-com/lithic-node/commit/8ee3b5ad7f8fa131ba865bc41b00d854ddbd4edc))

## 0.49.0 (2024-04-05)

Full Changelog: [v0.48.0...v0.49.0](https://github.com/lithic-com/lithic-node/compare/v0.48.0...v0.49.0)

### Features

* **api:** add detailed result CARD_NOT_ACTIVATED ([#375](https://github.com/lithic-com/lithic-node/issues/375)) ([602f79f](https://github.com/lithic-com/lithic-node/commit/602f79f7392726bef8dab1306d1d00c61cea6ba4))
* **api:** add event type digital_wallet.tokenization_two_factor_authentication_code_sent ([#371](https://github.com/lithic-com/lithic-node/issues/371)) ([7fd4853](https://github.com/lithic-com/lithic-node/commit/7fd48530e1b01d5417b309bca8af102a084c7707))
* **api:** add params spend_limit and spend_velocity ([#374](https://github.com/lithic-com/lithic-node/issues/374)) ([8abb9f9](https://github.com/lithic-com/lithic-node/commit/8abb9f906b25f09d4ce6747fd60cd2bf90ca76c9))
* **api:** add settlement_report.updated enum ([#366](https://github.com/lithic-com/lithic-node/issues/366)) ([6cc2baf](https://github.com/lithic-com/lithic-node/commit/6cc2baf8b9f49f393063f413c5b64aff0bf3a04c))
* **api:** update financial transaction status enum ([#369](https://github.com/lithic-com/lithic-node/issues/369)) ([7cdb881](https://github.com/lithic-com/lithic-node/commit/7cdb8818e2c4851a39c818341ab475d56139e4f9))
* **api:** update link to encrypted PIN block docs ([#376](https://github.com/lithic-com/lithic-node/issues/376)) ([7a9616e](https://github.com/lithic-com/lithic-node/commit/7a9616e23d396646985adfd409a0fa171d015dbf))
* **api:** updates ([#367](https://github.com/lithic-com/lithic-node/issues/367)) ([e14bf71](https://github.com/lithic-com/lithic-node/commit/e14bf7138ee3c76ce6e114b7225dfd3d79c449fe))


### Bug Fixes

* **client:** correctly send deno version header ([#364](https://github.com/lithic-com/lithic-node/issues/364)) ([573421e](https://github.com/lithic-com/lithic-node/commit/573421ec3ae4d992120fac2f5cadb9ae7a046022))


### Chores

* **deps:** bump yarn to v1.22.22 ([#373](https://github.com/lithic-com/lithic-node/issues/373)) ([a430c64](https://github.com/lithic-com/lithic-node/commit/a430c640862d7927ac0f57a02ee6e076e39c1ded))
* **deps:** remove unused dependency digest-fetch ([#372](https://github.com/lithic-com/lithic-node/issues/372)) ([66415bf](https://github.com/lithic-com/lithic-node/commit/66415bf4e18b8df1600d0087c4084e6c1a35da5b))
* **internal:** bump dependencies ([#368](https://github.com/lithic-com/lithic-node/issues/368)) ([94f8f5a](https://github.com/lithic-com/lithic-node/commit/94f8f5aa5d58d6f2f9e18cd4ad3da530e489b472))

## 0.48.0 (2024-03-21)

Full Changelog: [v0.47.0...v0.48.0](https://github.com/lithic-com/lithic-node/compare/v0.47.0...v0.48.0)

### Features

* **api:** adds closed state ([#363](https://github.com/lithic-com/lithic-node/issues/363)) ([06ad4b4](https://github.com/lithic-com/lithic-node/commit/06ad4b46652a7c41e95902d2fea05f441538b4de))
* **api:** updates ([#361](https://github.com/lithic-com/lithic-node/issues/361)) ([d6a20b2](https://github.com/lithic-com/lithic-node/commit/d6a20b29013f0a6fffbfc2d21c51ad5fd83479c0))


### Bug Fixes

* handle process.env being undefined in debug func ([#360](https://github.com/lithic-com/lithic-node/issues/360)) ([a110110](https://github.com/lithic-com/lithic-node/commit/a110110e2430c3a33d6b11a2b0b857b0d6fb3271))
* **internal:** make toFile use input file's options ([#357](https://github.com/lithic-com/lithic-node/issues/357)) ([7596a98](https://github.com/lithic-com/lithic-node/commit/7596a985951d02aae200f6fc2ebb4f042e8d9545))


### Chores

* add back examples ([d7d0cd7](https://github.com/lithic-com/lithic-node/commit/d7d0cd70b908c87c87030b39b2fb70e65e140972))
* add back removed code ([2805043](https://github.com/lithic-com/lithic-node/commit/2805043c47bbb9e622c140f6e73370813b6cd0e0))
* **docs:** add back custom readme code ([006ea15](https://github.com/lithic-com/lithic-node/commit/006ea15cf2ccda27733994b3f17374a6efa22438))
* **docs:** mention install from git repo ([#347](https://github.com/lithic-com/lithic-node/issues/347)) ([15d85c7](https://github.com/lithic-com/lithic-node/commit/15d85c74fec7b174f1a0521765a6fae766e9a715))
* **docs:** temporarily remove custom readme code ([#352](https://github.com/lithic-com/lithic-node/issues/352)) ([91afcaf](https://github.com/lithic-com/lithic-node/commit/91afcafebf688df3f7d96f6f3dd47e01c1133c4d))
* fix error handler in readme ([#348](https://github.com/lithic-com/lithic-node/issues/348)) ([cd14271](https://github.com/lithic-com/lithic-node/commit/cd142718a2c330b35dd817098c0686d935898e39))
* **internal:** update generated pragma comment ([#356](https://github.com/lithic-com/lithic-node/issues/356)) ([63c0e2e](https://github.com/lithic-com/lithic-node/commit/63c0e2eeb50584ebd50b013eef7a6931c51856f0))
* temporarily remove examples for migration ([0ed20a4](https://github.com/lithic-com/lithic-node/commit/0ed20a4f0dc63b1585d5d4c968f975804afa6b43))
* temporarily remove various code as part of refactor ([#354](https://github.com/lithic-com/lithic-node/issues/354)) ([69e70c5](https://github.com/lithic-com/lithic-node/commit/69e70c5a4a6a9691131b7de4a7b443c529ea218b))


### Documentation

* **contributing:** improve wording ([#344](https://github.com/lithic-com/lithic-node/issues/344)) ([37ece41](https://github.com/lithic-com/lithic-node/commit/37ece41dfdc9030aecb5064f7108a8fcbcf39d67))
* fix typo in CONTRIBUTING.md ([#355](https://github.com/lithic-com/lithic-node/issues/355)) ([f8f02cc](https://github.com/lithic-com/lithic-node/commit/f8f02cc06092c9ed04303968a070ef8b502cec05))
* **readme:** consistent use of sentence case in headings ([#358](https://github.com/lithic-com/lithic-node/issues/358)) ([ea571c3](https://github.com/lithic-com/lithic-node/commit/ea571c3a182725878bab7530d012898d454f722b))
* **readme:** document how to make undocumented requests ([#359](https://github.com/lithic-com/lithic-node/issues/359)) ([c218930](https://github.com/lithic-com/lithic-node/commit/c218930006576317a84a5fc6973e01fe21ee5f5e))
* **readme:** fix https proxy example ([#349](https://github.com/lithic-com/lithic-node/issues/349)) ([e40c8a8](https://github.com/lithic-com/lithic-node/commit/e40c8a8aa4302a32447af40e10faeeddea1dbcd9))
* **readme:** fix typo in custom fetch implementation ([#346](https://github.com/lithic-com/lithic-node/issues/346)) ([aedf750](https://github.com/lithic-com/lithic-node/commit/aedf7508a1afa9384d8bb9f0b33bb2327ed43866))
* remove extraneous --save and yarn install instructions ([#350](https://github.com/lithic-com/lithic-node/issues/350)) ([22d7f05](https://github.com/lithic-com/lithic-node/commit/22d7f057644060ad145b24ac90147a833c976021))

## 0.47.0 (2024-02-27)

Full Changelog: [v0.46.0...v0.47.0](https://github.com/lithic-com/lithic-node/compare/v0.46.0...v0.47.0)

### Features

* **api:** updates ([#342](https://github.com/lithic-com/lithic-node/issues/342)) ([d926ea3](https://github.com/lithic-com/lithic-node/commit/d926ea3f8d53ad618ab567bf7da40925ca3362d7))

## 0.46.0 (2024-02-23)

Full Changelog: [v0.45.0...v0.46.0](https://github.com/lithic-com/lithic-node/compare/v0.45.0...v0.46.0)

### Features

* **api:** tokenizations ([#341](https://github.com/lithic-com/lithic-node/issues/341)) ([d2c7eca](https://github.com/lithic-com/lithic-node/commit/d2c7ecad30e54d78b6a591fb77c17d01d46a5d52))


### Chores

* **internal:** update deps ([#339](https://github.com/lithic-com/lithic-node/issues/339)) ([0732da4](https://github.com/lithic-com/lithic-node/commit/0732da4b0042b186f4f980e58a924fc795ec7b2b))

## 0.45.0 (2024-02-21)

Full Changelog: [v0.44.0...v0.45.0](https://github.com/lithic-com/lithic-node/compare/v0.44.0...v0.45.0)

### Features

* **api:** create financial account and retry microdeposits endpoints ([#337](https://github.com/lithic-com/lithic-node/issues/337)) ([dff7d2e](https://github.com/lithic-com/lithic-node/commit/dff7d2e5d85ff03651d40f9156ac62b79903ce5f))

## 0.44.0 (2024-02-19)

Full Changelog: [v0.43.0...v0.44.0](https://github.com/lithic-com/lithic-node/compare/v0.43.0...v0.44.0)

### Features

* **api:** update financial_account_type and documentation ([#336](https://github.com/lithic-com/lithic-node/issues/336)) ([98ce85e](https://github.com/lithic-com/lithic-node/commit/98ce85e4dfe5e8598bcd3c22a7921818737db140))


### Chores

* **internal:** refactor release environment script ([#334](https://github.com/lithic-com/lithic-node/issues/334)) ([20478c1](https://github.com/lithic-com/lithic-node/commit/20478c1723839df06c05ce2a7117d8cac7805949))
* **tests:** add integration test for pagination ([#332](https://github.com/lithic-com/lithic-node/issues/332)) ([a9ebd05](https://github.com/lithic-com/lithic-node/commit/a9ebd05610384dadaed346997b61a76b0f7dcb54))

## 0.43.0 (2024-02-07)

Full Changelog: [v0.42.0...v0.43.0](https://github.com/lithic-com/lithic-node/compare/v0.42.0...v0.43.0)

### Features

* **api:** updates ([#331](https://github.com/lithic-com/lithic-node/issues/331)) ([902f5ce](https://github.com/lithic-com/lithic-node/commit/902f5ce31886d0603ff86e883edf9dd732ebfbf8))


### Chores

* **interal:** make link to api.md relative ([#325](https://github.com/lithic-com/lithic-node/issues/325)) ([3f8d597](https://github.com/lithic-com/lithic-node/commit/3f8d5972962834ae59fe972604c7761f849adb43))
* **internal:** enable building when git installed ([#328](https://github.com/lithic-com/lithic-node/issues/328)) ([7de9cb7](https://github.com/lithic-com/lithic-node/commit/7de9cb7247bcd6bce237ae5fde3dddcd6afdce12))
* **internal:** re-order pagination import ([#327](https://github.com/lithic-com/lithic-node/issues/327)) ([8cad9e1](https://github.com/lithic-com/lithic-node/commit/8cad9e1fb81710aeabc71003d3eed60b8ad95564))
* respect `application/vnd.api+json` content-type header ([#330](https://github.com/lithic-com/lithic-node/issues/330)) ([f52310a](https://github.com/lithic-com/lithic-node/commit/f52310aff80839bfd0638afd712ec56ed8551c01))


### Documentation

* add a CONTRIBUTING.md ([#329](https://github.com/lithic-com/lithic-node/issues/329)) ([c4131e8](https://github.com/lithic-com/lithic-node/commit/c4131e8a631e0e605135a75db4663e6832544d50))

## 0.42.0 (2024-01-31)

Full Changelog: [v0.41.0...v0.42.0](https://github.com/lithic-com/lithic-node/compare/v0.41.0...v0.42.0)

### Features

* **api:** add `account_token` and `card_program_token` to `Card` ([#323](https://github.com/lithic-com/lithic-node/issues/323)) ([8ba732b](https://github.com/lithic-com/lithic-node/commit/8ba732b03a17d4e9b4f8db0ae60abe3321ab768d))

## 0.41.0 (2024-01-31)

Full Changelog: [v0.40.0...v0.41.0](https://github.com/lithic-com/lithic-node/compare/v0.40.0...v0.41.0)

### Features

* remove idempotency headers ([#322](https://github.com/lithic-com/lithic-node/issues/322)) ([05dc237](https://github.com/lithic-com/lithic-node/commit/05dc237aa646abbdecbf3c5431b3d53ccf302039))


### Chores

* **internal:** support pre-release versioning ([#320](https://github.com/lithic-com/lithic-node/issues/320)) ([4798a86](https://github.com/lithic-com/lithic-node/commit/4798a86bf3f2652304bd999813d960acd836546b))

## 0.40.0 (2024-01-30)

Full Changelog: [v0.39.0...v0.40.0](https://github.com/lithic-com/lithic-node/compare/v0.39.0...v0.40.0)

### Features

* **api:** add search_by_pan endpoint ([#317](https://github.com/lithic-com/lithic-node/issues/317)) ([8d91e10](https://github.com/lithic-com/lithic-node/commit/8d91e101282b57362ecc68602a5932fd1adcfc43))


### Bug Fixes

* **pagination:** send correct request param ([#319](https://github.com/lithic-com/lithic-node/issues/319)) ([525bb09](https://github.com/lithic-com/lithic-node/commit/525bb09548977025c7cef3e564f9fafeef773f67))

## 0.39.0 (2024-01-23)

Full Changelog: [v0.38.3...v0.39.0](https://github.com/lithic-com/lithic-node/compare/v0.38.3...v0.39.0)

### ⚠ BREAKING CHANGES

* **api:** change account holder creation response, new settlement detail type ([#316](https://github.com/lithic-com/lithic-node/issues/316))

### Features

* **api:** change account holder creation response, new settlement detail type ([#316](https://github.com/lithic-com/lithic-node/issues/316)) ([fe91c2c](https://github.com/lithic-com/lithic-node/commit/fe91c2ca5bae3390807959a143366b970301363f))


### Chores

* **internal:** add internal helpers & improve build scripts ([#314](https://github.com/lithic-com/lithic-node/issues/314)) ([6053728](https://github.com/lithic-com/lithic-node/commit/605372816a51451a707c672089d6366a19724907))

## 0.38.3 (2024-01-18)

Full Changelog: [v0.38.2...v0.38.3](https://github.com/lithic-com/lithic-node/compare/v0.38.2...v0.38.3)

### Bug Fixes

* allow body type in RequestOptions to be null ([#313](https://github.com/lithic-com/lithic-node/issues/313)) ([ebdbd9b](https://github.com/lithic-com/lithic-node/commit/ebdbd9bdad7b1b096ed03ef2498ab724100dc313))


### Chores

* **ci:** rely on Stainless GitHub App for releases ([#311](https://github.com/lithic-com/lithic-node/issues/311)) ([f477c92](https://github.com/lithic-com/lithic-node/commit/f477c92bb51d6d4f855807d95fd3a8a900cd325c))

## 0.38.2 (2024-01-17)

Full Changelog: [v0.38.1...v0.38.2](https://github.com/lithic-com/lithic-node/compare/v0.38.1...v0.38.2)

### Features

* **api:** updates ([#307](https://github.com/lithic-com/lithic-node/issues/307)) ([5e96e05](https://github.com/lithic-com/lithic-node/commit/5e96e053dd8bba20680d8033bd135d70ab67a01f))


### Chores

* **internal:** narrow type into stringifyQuery ([#303](https://github.com/lithic-com/lithic-node/issues/303)) ([d7ae5fa](https://github.com/lithic-com/lithic-node/commit/d7ae5faa5e2c6b013ed20b46256887c36b449866))


### Documentation

* fix missing async in readme code sample ([#306](https://github.com/lithic-com/lithic-node/issues/306)) ([b5fb8e6](https://github.com/lithic-com/lithic-node/commit/b5fb8e6761d1d0c9292a03271ccf5e051c52241a))
* **readme:** improve api reference ([#305](https://github.com/lithic-com/lithic-node/issues/305)) ([9522c00](https://github.com/lithic-com/lithic-node/commit/9522c006e3992a48451a0b1322c260e04d25b33b))

## 0.38.1 (2024-01-10)

Full Changelog: [v0.38.0...v0.38.1](https://github.com/lithic-com/lithic-node/compare/v0.38.0...v0.38.1)

### Bug Fixes

* use default base url if BASE_URL env var is blank ([#301](https://github.com/lithic-com/lithic-node/issues/301)) ([d3e8c86](https://github.com/lithic-com/lithic-node/commit/d3e8c861c9315dfc2aae8c4b42e6bf7ac6f35ed3))

## 0.38.0 (2024-01-09)

Full Changelog: [v0.37.1...v0.38.0](https://github.com/lithic-com/lithic-node/compare/v0.37.1...v0.38.0)

### Features

* **api:** add card renew endpoint ([#300](https://github.com/lithic-com/lithic-node/issues/300)) ([70e0a62](https://github.com/lithic-com/lithic-node/commit/70e0a62450325abe4d212aa427e2609ba72b7082))


### Chores

* add .keep files for examples and custom code directories ([#299](https://github.com/lithic-com/lithic-node/issues/299)) ([3005a13](https://github.com/lithic-com/lithic-node/commit/3005a13fe201bdf8e3e8766b8e28a191cde0fdb5))
* **internal:** improve type signatures ([#297](https://github.com/lithic-com/lithic-node/issues/297)) ([001e3d6](https://github.com/lithic-com/lithic-node/commit/001e3d6b9958fa88f3cad8337894cb7d3d966d15))

## 0.37.1 (2024-01-04)

Full Changelog: [v0.37.0...v0.37.1](https://github.com/lithic-com/lithic-node/compare/v0.37.0...v0.37.1)

### Bug Fixes

* **headers:** always send lowercase headers and strip undefined (BREAKING in rare cases) ([#296](https://github.com/lithic-com/lithic-node/issues/296)) ([8043177](https://github.com/lithic-com/lithic-node/commit/8043177b64bff647735a90c08ef161b17e25683a))


### Chores

* **deps:** update jest ([#290](https://github.com/lithic-com/lithic-node/issues/290)) ([2d4c21a](https://github.com/lithic-com/lithic-node/commit/2d4c21a8b363a8d56fe14d3ec0f1092156aebd26))
* **internal:** bump license ([#295](https://github.com/lithic-com/lithic-node/issues/295)) ([1da8c05](https://github.com/lithic-com/lithic-node/commit/1da8c05575322011ea04b58ffa2c99bf3da94df0))
* **internal:** minor updates to pagination ([#293](https://github.com/lithic-com/lithic-node/issues/293)) ([af09ce3](https://github.com/lithic-com/lithic-node/commit/af09ce37fa59f7ccdb68d3bd38aa0617a5b98639))


### Documentation

* reformat README.md ([#294](https://github.com/lithic-com/lithic-node/issues/294)) ([5d6ac23](https://github.com/lithic-com/lithic-node/commit/5d6ac236bdce41de15dc6166f26761267d54a7db))


### Refactors

* write jest config in typescript ([#292](https://github.com/lithic-com/lithic-node/issues/292)) ([d33f6a9](https://github.com/lithic-com/lithic-node/commit/d33f6a99a80b01fd7760c9cb7bce64dfbc59abed))

## 0.37.0 (2023-12-18)

Full Changelog: [v0.36.0...v0.37.0](https://github.com/lithic-com/lithic-node/compare/v0.36.0...v0.37.0)

### Features

* **api:** remove /auth_stream enrollment endpoints ([#289](https://github.com/lithic-com/lithic-node/issues/289)) ([6bd65c2](https://github.com/lithic-com/lithic-node/commit/6bd65c243a1528347d728ef6c797f2601173c0f9))


### Chores

* **ci:** run release workflow once per day ([#287](https://github.com/lithic-com/lithic-node/issues/287)) ([4b0d12b](https://github.com/lithic-com/lithic-node/commit/4b0d12bdedfcd423b8d13fa520d16881fc67adb3))
* **deps:** update dependency ts-jest to v29.1.1 ([#288](https://github.com/lithic-com/lithic-node/issues/288)) ([91d0bf5](https://github.com/lithic-com/lithic-node/commit/91d0bf5d5cc24f29dbb7f175baf0d5a5fe40b93d))
* update dependencies ([#285](https://github.com/lithic-com/lithic-node/issues/285)) ([682fe93](https://github.com/lithic-com/lithic-node/commit/682fe93cd2e31f78b38b8addb3c858ea72061ed7))

## 0.36.0 (2023-12-15)

Full Changelog: [v0.35.0...v0.36.0](https://github.com/lithic-com/lithic-node/compare/v0.35.0...v0.36.0)

### Features

* **api:** rename `token` and `type` to `financial_account_token` and `financial_account_type` ([#284](https://github.com/lithic-com/lithic-node/issues/284)) ([b1a5ca3](https://github.com/lithic-com/lithic-node/commit/b1a5ca3f412f75f8b91331a4b3e4a896b348b2eb))


### Chores

* update prettier ([#283](https://github.com/lithic-com/lithic-node/issues/283)) ([d93b312](https://github.com/lithic-com/lithic-node/commit/d93b312003324eb6a8c5b7751b3de45901ac7e1a))


### Build System

* specify `packageManager: yarn` ([#282](https://github.com/lithic-com/lithic-node/issues/282)) ([272aa2f](https://github.com/lithic-com/lithic-node/commit/272aa2f537722f469ed936ee376ca3ef25c1f8c4))

## 0.35.0 (2023-12-05)

Full Changelog: [v0.34.0...v0.35.0](https://github.com/lithic-com/lithic-node/compare/v0.34.0...v0.35.0)

### Features

* **api:** remove `CLOSED` account enum and update docstrings ([#279](https://github.com/lithic-com/lithic-node/issues/279)) ([2b80c73](https://github.com/lithic-com/lithic-node/commit/2b80c73adc9e886805b15657be4a0e8f196a2968))
* **client:** support reading the base url from an env variable ([#277](https://github.com/lithic-com/lithic-node/issues/277)) ([b14eb4e](https://github.com/lithic-com/lithic-node/commit/b14eb4e2fffd6d0f1586e13fff18c72b3f070ca4))


### Documentation

* **readme:** update example snippets ([#275](https://github.com/lithic-com/lithic-node/issues/275)) ([a576c08](https://github.com/lithic-com/lithic-node/commit/a576c08f0189151ec01cfbffe7e919dfe57d396e))

## 0.34.0 (2023-11-28)

Full Changelog: [v0.33.0...v0.34.0](https://github.com/lithic-com/lithic-node/compare/v0.33.0...v0.34.0)

### Features

* allow installing package directly from github ([#270](https://github.com/lithic-com/lithic-node/issues/270)) ([555692a](https://github.com/lithic-com/lithic-node/commit/555692ac90c11178eb7dd6e411270b5f2218f469))
* **api:** add `get spend_limits` endpoints to `cards` and `accounts` ([#274](https://github.com/lithic-com/lithic-node/issues/274)) ([5d33f20](https://github.com/lithic-com/lithic-node/commit/5d33f202966e92f5e7b9c80172ca07083742e34c))


### Chores

* **internal:** don't call prepare in dist ([#271](https://github.com/lithic-com/lithic-node/issues/271)) ([5420731](https://github.com/lithic-com/lithic-node/commit/54207317048e73e68571ad96a4be4b908d0cb29d))
* **internal:** remove file import and conditionally run prepare ([#272](https://github.com/lithic-com/lithic-node/issues/272)) ([cb40535](https://github.com/lithic-com/lithic-node/commit/cb40535f39f7ee6bc0d80e82b818fdfcceb9cfa0))
* **internal:** update stats file ([#268](https://github.com/lithic-com/lithic-node/issues/268)) ([67a820a](https://github.com/lithic-com/lithic-node/commit/67a820aeadb9d4070e7c1ca319f8c0d73f8a99ea))

## 0.33.0 (2023-11-16)

Full Changelog: [v0.32.0...v0.33.0](https://github.com/lithic-com/lithic-node/compare/v0.32.0...v0.33.0)

### Features

* **api:** updates ([#267](https://github.com/lithic-com/lithic-node/issues/267)) ([0dcdd40](https://github.com/lithic-com/lithic-node/commit/0dcdd40c11c82efda40baead1089ababc886fb66))


### Chores

* **internal:** update APIResource structure ([#266](https://github.com/lithic-com/lithic-node/issues/266)) ([d34c847](https://github.com/lithic-com/lithic-node/commit/d34c8473d516e7beee540a869de50936dbbd0631))
* **internal:** update jest config ([#264](https://github.com/lithic-com/lithic-node/issues/264)) ([5118b1c](https://github.com/lithic-com/lithic-node/commit/5118b1c06f22aeab66650329aa6e5765008247c6))

## 0.32.0 (2023-11-09)

Full Changelog: [v0.31.0...v0.32.0](https://github.com/lithic-com/lithic-node/compare/v0.31.0...v0.32.0)

### Features

* **api:** updates ([#262](https://github.com/lithic-com/lithic-node/issues/262)) ([e1a8210](https://github.com/lithic-com/lithic-node/commit/e1a82105853f56414520c1cd388b5d19238a424e))

## 0.31.0 (2023-11-08)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/lithic-com/lithic-node/compare/v0.30.0...v0.31.0)

### Features

* **client:** allow binary returns ([#254](https://github.com/lithic-com/lithic-node/issues/254)) ([81e167f](https://github.com/lithic-com/lithic-node/commit/81e167f2ef0ca6d1f8608b71e5939b4caaba592b))


### Bug Fixes

* **api:** correct type for other fees details ([#261](https://github.com/lithic-com/lithic-node/issues/261)) ([f1712b7](https://github.com/lithic-com/lithic-node/commit/f1712b71dfdece83545ca4418fd65f13a7b50818))


### Chores

* **ci:** update release-please config ([#258](https://github.com/lithic-com/lithic-node/issues/258)) ([7287470](https://github.com/lithic-com/lithic-node/commit/7287470b448057ea3f22784afc44f201316606ed))
* **docs:** fix github links ([#259](https://github.com/lithic-com/lithic-node/issues/259)) ([0536726](https://github.com/lithic-com/lithic-node/commit/0536726cac6c0d5fbe817bcc03294bb8b8337f29))
* **internal:** update tsconfig ([#260](https://github.com/lithic-com/lithic-node/issues/260)) ([3d54a22](https://github.com/lithic-com/lithic-node/commit/3d54a22856d0b2bd2c2598f322b308d61f8f5a49))


### Documentation

* document customizing fetch ([#257](https://github.com/lithic-com/lithic-node/issues/257)) ([79cc0c4](https://github.com/lithic-com/lithic-node/commit/79cc0c49d68063352478aba7f8379bd27c474080))
* improve account holder control person documentation ([#256](https://github.com/lithic-com/lithic-node/issues/256)) ([7d86876](https://github.com/lithic-com/lithic-node/commit/7d868765109f5adf4de1d845d8ee27ee60728214))

## 0.30.0 (2023-11-01)

Full Changelog: [v0.29.0...v0.30.0](https://github.com/lithic-com/lithic-node/compare/v0.29.0...v0.30.0)

### Features

* **api:** add verification_attempts response property ([#253](https://github.com/lithic-com/lithic-node/issues/253)) ([6789b54](https://github.com/lithic-com/lithic-node/commit/6789b543bb0b97bde269d70ef58f293ce2e88189))
* **github:** include a devcontainer setup ([#252](https://github.com/lithic-com/lithic-node/issues/252)) ([72f981e](https://github.com/lithic-com/lithic-node/commit/72f981ed2b7fa79aad2d37532721d6628d10972e))


### Chores

* **internal:** update gitignore ([#250](https://github.com/lithic-com/lithic-node/issues/250)) ([8cbcaf7](https://github.com/lithic-com/lithic-node/commit/8cbcaf7e6f68a862b7a926769cae3b4835312326))

## 0.29.0 (2023-10-26)

Full Changelog: [v0.28.1...v0.29.0](https://github.com/lithic-com/lithic-node/compare/v0.28.1...v0.29.0)

### Features

* **api:** add CardProgram and DigitalCardArt resources ([#248](https://github.com/lithic-com/lithic-node/issues/248)) ([f25fbcd](https://github.com/lithic-com/lithic-node/commit/f25fbcdb5a454f10754dfc02de62350d8bd67d74))

## 0.28.1 (2023-10-25)

Full Changelog: [v0.28.0...v0.28.1](https://github.com/lithic-com/lithic-node/compare/v0.28.0...v0.28.1)

### Bug Fixes

* typo in build script ([#247](https://github.com/lithic-com/lithic-node/issues/247)) ([8d76631](https://github.com/lithic-com/lithic-node/commit/8d76631f29965a04ee9583e957c024a4c537ab32))

## 0.28.0 (2023-10-24)

Full Changelog: [v0.27.4...v0.28.0](https://github.com/lithic-com/lithic-node/compare/v0.27.4...v0.28.0)

### Features

* **api:** add AUTH_STREAM_ACCESS to responder endpoints ([#243](https://github.com/lithic-com/lithic-node/issues/243)) ([d1570e4](https://github.com/lithic-com/lithic-node/commit/d1570e46a8208a5ca427dcb87915af1a38f2aba2))
* **api:** add verification_failed_reason ([#240](https://github.com/lithic-com/lithic-node/issues/240)) ([479105b](https://github.com/lithic-com/lithic-node/commit/479105b8b1abd7772e92b9346dd0f94932edb960))
* **api:** updates ([#238](https://github.com/lithic-com/lithic-node/issues/238)) ([ad1a63d](https://github.com/lithic-com/lithic-node/commit/ad1a63d9bb86ca5d34eb314a46908d1568e6d1dd))
* **client:** adjust retry behavior to be exponential backoff ([#244](https://github.com/lithic-com/lithic-node/issues/244)) ([c0ef94a](https://github.com/lithic-com/lithic-node/commit/c0ef94ad094ca3bf8dd60dfe010aa7ff2978655f))
* handle 204 No Content gracefully ([#242](https://github.com/lithic-com/lithic-node/issues/242)) ([ebfe705](https://github.com/lithic-com/lithic-node/commit/ebfe705d95a737d4650013448cc53a0ab6f8f9bc))
* make webhook headers case insensitive ([#234](https://github.com/lithic-com/lithic-node/issues/234)) ([5afd7d6](https://github.com/lithic-com/lithic-node/commit/5afd7d673a5751fde8003ed54563e3e006b589fc))


### Bug Fixes

* import web-streams-polyfill without overriding globals ([#239](https://github.com/lithic-com/lithic-node/issues/239)) ([c617c1d](https://github.com/lithic-com/lithic-node/commit/c617c1d5755bb1ef586ad12a0baca549ffcf396b))
* improve status code in error messages ([#236](https://github.com/lithic-com/lithic-node/issues/236)) ([adc5e38](https://github.com/lithic-com/lithic-node/commit/adc5e384e03dc7ae1674fcf267faa0b1a13b83fa))


### Chores

* **internal:** refactor status code printing in error ([#231](https://github.com/lithic-com/lithic-node/issues/231)) ([216d5e8](https://github.com/lithic-com/lithic-node/commit/216d5e809fcf6c8d80b2ca19ecd4a0ea58584e21))
* show deprecation notice on re-export ([#229](https://github.com/lithic-com/lithic-node/issues/229)) ([788052d](https://github.com/lithic-com/lithic-node/commit/788052dbac6dde9d779c5218f5b8710873fb386c))
* update comment ([#235](https://github.com/lithic-com/lithic-node/issues/235)) ([0344965](https://github.com/lithic-com/lithic-node/commit/03449651df36c56289be10177dcaeb915d5ddb2d))


### Documentation

* organisation -&gt; organization (UK to US English) ([#237](https://github.com/lithic-com/lithic-node/issues/237)) ([106fc60](https://github.com/lithic-com/lithic-node/commit/106fc601f4675ca304d2b81f90c99e52fd26fc2c))


### Refactors

* **test:** refactor authentication tests ([#232](https://github.com/lithic-com/lithic-node/issues/232)) ([bb38ca7](https://github.com/lithic-com/lithic-node/commit/bb38ca72597b990f60f45248c31b5ced436dbc7e))

## 0.27.4 (2023-10-11)

Full Changelog: [v0.27.3...v0.27.4](https://github.com/lithic-com/lithic-node/compare/v0.27.3...v0.27.4)

### Bug Fixes

* fix namespace exports regression ([#227](https://github.com/lithic-com/lithic-node/issues/227)) ([2741a5e](https://github.com/lithic-com/lithic-node/commit/2741a5e7cfa3dae1169ac2f95bce69cda669bfbf))

## 0.27.3 (2023-10-11)

Full Changelog: [v0.27.2...v0.27.3](https://github.com/lithic-com/lithic-node/compare/v0.27.2...v0.27.3)

### Bug Fixes

* **client:** eliminate circular imports, which cause runtime errors in webpack dev bundles ([#226](https://github.com/lithic-com/lithic-node/issues/226)) ([9c58051](https://github.com/lithic-com/lithic-node/commit/9c58051e7c1d7d4269bad070fef4cecb0d813b2e))
* prevent ReferenceError, update compatibility to ES2020 and Node 18+ ([#224](https://github.com/lithic-com/lithic-node/issues/224)) ([add547a](https://github.com/lithic-com/lithic-node/commit/add547a09ac41f28653719366bb528efe5441c12))


### Chores

* bump ([2f7e59f](https://github.com/lithic-com/lithic-node/commit/2f7e59fb18c8475b72afa4487047672ea077e600))

## 0.27.2 (2023-10-05)

Full Changelog: [v0.27.1...v0.27.2](https://github.com/lithic-com/lithic-node/compare/v0.27.1...v0.27.2)

### Features

* **api:** updates ([#223](https://github.com/lithic-com/lithic-node/issues/223)) ([e9524ba](https://github.com/lithic-com/lithic-node/commit/e9524ba233a86c2af38d3b9a08c25f9ac4081639))

## 0.27.1 (2023-10-03)

Full Changelog: [v0.27.0...v0.27.1](https://github.com/lithic-com/lithic-node/compare/v0.27.0...v0.27.1)

### Chores

* **ci:** remove reviewer ([#219](https://github.com/lithic-com/lithic-node/issues/219)) ([a8b6fa2](https://github.com/lithic-com/lithic-node/commit/a8b6fa2371328d217690d8c9127803abcbdbcdc6))
* **internal:** update lock file ([#217](https://github.com/lithic-com/lithic-node/issues/217)) ([63ffd1e](https://github.com/lithic-com/lithic-node/commit/63ffd1ecce1446d4156c265547297e2ccdd93946))
* **tests:** update test examples ([#221](https://github.com/lithic-com/lithic-node/issues/221)) ([1b85ec7](https://github.com/lithic-com/lithic-node/commit/1b85ec75ab03aca5f0ba6df0b6fb46c30b2ee6fc))

## 0.27.0 (2023-09-29)

Full Changelog: [v0.26.9...v0.27.0](https://github.com/lithic-com/lithic-node/compare/v0.26.9...v0.27.0)

### ⚠ BREAKING CHANGES

* **api:** remove `post /webhooks/account_holders` endpoint ([#214](https://github.com/lithic-com/lithic-node/issues/214))

### Refactors

* **api:** remove `post /webhooks/account_holders` endpoint ([#214](https://github.com/lithic-com/lithic-node/issues/214)) ([b9191ae](https://github.com/lithic-com/lithic-node/commit/b9191aec3803ba64c7787a1486926502d03b3f45))

## 0.26.9 (2023-09-25)

Full Changelog: [v0.26.8...v0.26.9](https://github.com/lithic-com/lithic-node/compare/v0.26.8...v0.26.9)

### Features

* **client:** handle retry-after with a date ([#213](https://github.com/lithic-com/lithic-node/issues/213)) ([53eb832](https://github.com/lithic-com/lithic-node/commit/53eb832e403bcd6ccf1820f66ecd47b44b8aad3f))
* **package:** export a root error type ([#212](https://github.com/lithic-com/lithic-node/issues/212)) ([78f89c1](https://github.com/lithic-com/lithic-node/commit/78f89c1b8ff5bf7e521c178da7af8abb2b466963))


### Documentation

* **api.md:** add shared models ([#211](https://github.com/lithic-com/lithic-node/issues/211)) ([bd02f27](https://github.com/lithic-com/lithic-node/commit/bd02f27a3126ffa6ccaee90b71c7c0a5b3301af5))
* **README:** fix variable names in some examples ([#209](https://github.com/lithic-com/lithic-node/issues/209)) ([4b28d0d](https://github.com/lithic-com/lithic-node/commit/4b28d0dcac8ab512eaff022608da00bdb74459d3))

## 0.26.8 (2023-09-20)

Full Changelog: [v0.26.7...v0.26.8](https://github.com/lithic-com/lithic-node/compare/v0.26.7...v0.26.8)

### Features

* **api:** add simulation endpoints, event types, fix transfer request AuthRule ([#208](https://github.com/lithic-com/lithic-node/issues/208)) ([871707e](https://github.com/lithic-com/lithic-node/commit/871707e4fc158019a835c253a8a0ea1eea17ed57))
* **client:** support importing node or web shims manually ([#207](https://github.com/lithic-com/lithic-node/issues/207)) ([0f6a2c5](https://github.com/lithic-com/lithic-node/commit/0f6a2c509a92054cafb44c8eec00ff43906930be))


### Documentation

* **readme:** remove incorrect wording in opening ([#205](https://github.com/lithic-com/lithic-node/issues/205)) ([c51c676](https://github.com/lithic-com/lithic-node/commit/c51c676ac098525164719c71bcc4247b5af57627))

## 0.26.7 (2023-09-15)

Full Changelog: [v0.26.6...v0.26.7](https://github.com/lithic-com/lithic-node/compare/v0.26.6...v0.26.7)

### Features

* **client:** retry on 408 Request Timeout ([#200](https://github.com/lithic-com/lithic-node/issues/200)) ([177aac2](https://github.com/lithic-com/lithic-node/commit/177aac2041d2991fd2feaaa2a72ab1a3ac95fcfa))
* **errors:** add status code to error message ([#204](https://github.com/lithic-com/lithic-node/issues/204)) ([161bac0](https://github.com/lithic-com/lithic-node/commit/161bac0176d76b057c21bc70744941d6c13d520f))


### Documentation

* declare Bun 1.0 officially supported ([#203](https://github.com/lithic-com/lithic-node/issues/203)) ([8c0bd7b](https://github.com/lithic-com/lithic-node/commit/8c0bd7be188d2fd44360192b21eed1db0c47d859))

## 0.26.6 (2023-09-11)

Full Changelog: [v0.26.5...v0.26.6](https://github.com/lithic-com/lithic-node/compare/v0.26.5...v0.26.6)

### Features

* **api:** add Simulate Return Payment endpoint ([#197](https://github.com/lithic-com/lithic-node/issues/197)) ([aa14a06](https://github.com/lithic-com/lithic-node/commit/aa14a06ba6120b4396873ed725e37bbf5ea08d44))
* **api:** add tokenizations.simulate and correct typo'd enum  ([#194](https://github.com/lithic-com/lithic-node/issues/194)) ([f1dbedd](https://github.com/lithic-com/lithic-node/commit/f1dbedd8e578aa30c41f38ef4ee5c372784ce938))
* **api:** add user defined id ([#186](https://github.com/lithic-com/lithic-node/issues/186)) ([8c481b0](https://github.com/lithic-com/lithic-node/commit/8c481b0d6b7c3370f71016340a87cbdbcd16e5ac))
* fixes tests where an array has to have unique enum values ([#190](https://github.com/lithic-com/lithic-node/issues/190)) ([e01263e](https://github.com/lithic-com/lithic-node/commit/e01263e9226dcae3475a50871318a4bf7356be19))
* **package:** add Bun export map ([#182](https://github.com/lithic-com/lithic-node/issues/182)) ([ef48557](https://github.com/lithic-com/lithic-node/commit/ef48557a10349db5742c867f11e0c6b5f1b6f716))


### Bug Fixes

* **client:** fix TS errors that appear when users Go to Source in VSCode ([#188](https://github.com/lithic-com/lithic-node/issues/188)) ([6e8ac02](https://github.com/lithic-com/lithic-node/commit/6e8ac02e4128696e866b0745cf702301f904f283))
* **client:** handle case where the client is instantiated with a undefined baseURL ([#189](https://github.com/lithic-com/lithic-node/issues/189)) ([c212d5c](https://github.com/lithic-com/lithic-node/commit/c212d5c7158dd93ab5b959771e56bc34209bc056))
* **client:** use explicit file extensions in _shims imports ([#185](https://github.com/lithic-com/lithic-node/issues/185)) ([9b4ef88](https://github.com/lithic-com/lithic-node/commit/9b4ef885e7694fe5146401f7d97afdfbabab9e34))
* fix module not found errors in Vercel edge ([#196](https://github.com/lithic-com/lithic-node/issues/196)) ([404400c](https://github.com/lithic-com/lithic-node/commit/404400c50def4dd357cd93b36abc12e31e9e4b8a))
* **readme:** update link to api.md to use the correct branch ([#192](https://github.com/lithic-com/lithic-node/issues/192)) ([d6e4a79](https://github.com/lithic-com/lithic-node/commit/d6e4a79d441f8cdbd2caca949086cddfdca77577))


### Chores

* **internal:** export helper from core ([#193](https://github.com/lithic-com/lithic-node/issues/193)) ([b50dc2f](https://github.com/lithic-com/lithic-node/commit/b50dc2fb29ed49349d75efb59c714116be009706))
* **internal:** fix the names of method param objects ([#187](https://github.com/lithic-com/lithic-node/issues/187)) ([058538e](https://github.com/lithic-com/lithic-node/commit/058538e1ad8c9283063925a3f6a7324076c4eccc))
* **internal:** minor formatting changes ([#195](https://github.com/lithic-com/lithic-node/issues/195)) ([4e26640](https://github.com/lithic-com/lithic-node/commit/4e26640dda01497aeeef2be354b7943ad54a55c7))


### Documentation

* **readme:** add link to api.md ([#191](https://github.com/lithic-com/lithic-node/issues/191)) ([8810055](https://github.com/lithic-com/lithic-node/commit/88100551fd10dd9361cb94681c9bef412226ef51))

## 0.26.5 (2023-08-29)

Full Changelog: [v0.26.4...v0.26.5](https://github.com/lithic-com/lithic-node/compare/v0.26.4...v0.26.5)

### Bug Fixes

* **types:** improve getNextPage() return type ([#180](https://github.com/lithic-com/lithic-node/issues/180)) ([4b62f59](https://github.com/lithic-com/lithic-node/commit/4b62f59005e623d6620e11ad0e65d4f94dadb1f7))


### Chores

* **ci:** setup workflows to create releases and release PRs ([#177](https://github.com/lithic-com/lithic-node/issues/177)) ([34892ee](https://github.com/lithic-com/lithic-node/commit/34892ee60338e1c941310bbb4917eae4d673cc98))


### Documentation

* **api.md:** improve names ([#181](https://github.com/lithic-com/lithic-node/issues/181)) ([b999542](https://github.com/lithic-com/lithic-node/commit/b999542a85f8d8684ccde9d464c645a8d6a9da0f))

## [0.26.4](https://github.com/lithic-com/lithic-node/compare/v0.26.3...v0.26.4) (2023-08-26)


### Chores

* **internal:** add helper method ([#174](https://github.com/lithic-com/lithic-node/issues/174)) ([25c194d](https://github.com/lithic-com/lithic-node/commit/25c194d7fe600f4b96914b13b67f9db3b1c70ee4))

## [0.26.3](https://github.com/lithic-com/lithic-node/compare/v0.26.2...v0.26.3) (2023-08-24)


### Features

* **types:** export RequestOptions type ([#171](https://github.com/lithic-com/lithic-node/issues/171)) ([23b17a5](https://github.com/lithic-com/lithic-node/commit/23b17a58c897b5cd4fed93bb1de346442ed8f94b))


### Bug Fixes

* **core:** fix navigator check for strange environments ([#169](https://github.com/lithic-com/lithic-node/issues/169)) ([2effb1e](https://github.com/lithic-com/lithic-node/commit/2effb1eacb6c83497f1c17c39d68e0bc3aa9bc85))


### Chores

* **internal:** add missing eslint-plugin-prettier ([#168](https://github.com/lithic-com/lithic-node/issues/168)) ([f633bec](https://github.com/lithic-com/lithic-node/commit/f633bec5e82a6096b4de9d6c11c4f47e6766b4fe))
* **internal:** export HeadersInit type shim ([#172](https://github.com/lithic-com/lithic-node/issues/172)) ([7087a5e](https://github.com/lithic-com/lithic-node/commit/7087a5e1e7f2746da3e66385a70b09d7e5163f80))
* **internal:** minor reformatting of code ([#166](https://github.com/lithic-com/lithic-node/issues/166)) ([4fe0f2e](https://github.com/lithic-com/lithic-node/commit/4fe0f2ee4d86cf3152b5bec1e3779902d9140f5b))

## [0.26.2](https://github.com/lithic-com/lithic-node/compare/v0.26.1...v0.26.2) (2023-08-17)


### Features

* **client:** improve compatibility with Bun ([#164](https://github.com/lithic-com/lithic-node/issues/164)) ([83be353](https://github.com/lithic-com/lithic-node/commit/83be353583a543e86ecec579d0cbdb6062a526ab))
* **docs:** add documentation to the client constructor ([#162](https://github.com/lithic-com/lithic-node/issues/162)) ([085b3ce](https://github.com/lithic-com/lithic-node/commit/085b3ce5342f8cb96543902eafe8c673eb8df477))

## [0.26.1](https://github.com/lithic-com/lithic-node/compare/v0.26.0...v0.26.1) (2023-08-16)


### Bug Fixes

* **client:** fix TypeError when a request gets retried ([#159](https://github.com/lithic-com/lithic-node/issues/159)) ([2479a1d](https://github.com/lithic-com/lithic-node/commit/2479a1deca834002d8a1a23af1ef9abeb6ffd00b))

## [0.26.0](https://github.com/lithic-com/lithic-node/compare/v0.25.0...v0.26.0) (2023-08-15)


### ⚠ BREAKING CHANGES

* **api:** change `key` to `secret` ([#151](https://github.com/lithic-com/lithic-node/issues/151))

### Features

* allow a default timeout to be set for clients ([#153](https://github.com/lithic-com/lithic-node/issues/153)) ([cfcf540](https://github.com/lithic-com/lithic-node/commit/cfcf540c9aa2469db86d4d2955e572fa4077bc46))
* **api:** change `key` to `secret` ([#151](https://github.com/lithic-com/lithic-node/issues/151)) ([cbdf6ff](https://github.com/lithic-com/lithic-node/commit/cbdf6ff24b7dac25c7adda0fc052b3621667a995))


### Chores

* assign default reviewers to release PRs ([#154](https://github.com/lithic-com/lithic-node/issues/154)) ([6f2d47c](https://github.com/lithic-com/lithic-node/commit/6f2d47c0a6a1fd8a1f599fc464e1b9b53987847d))
* **client:** send Idempotency-Key header ([#157](https://github.com/lithic-com/lithic-node/issues/157)) ([c4cc591](https://github.com/lithic-com/lithic-node/commit/c4cc591b9936f348d528cc3ae202f340e08555d2))
* **internal:** fix error happening in CloudFlare pages ([#155](https://github.com/lithic-com/lithic-node/issues/155)) ([e92275b](https://github.com/lithic-com/lithic-node/commit/e92275b077d6fe2d3c5b2112ac4fe12b40d95260))
* **internal:** improve error message when option is missing ([#156](https://github.com/lithic-com/lithic-node/issues/156)) ([2b611e1](https://github.com/lithic-com/lithic-node/commit/2b611e107b4da4207c43dc0c53a8a64e6530d1ca))

## [0.25.0](https://github.com/lithic-com/lithic-node/compare/v0.24.7...v0.25.0) (2023-08-11)


### ⚠ BREAKING CHANGES

* **client:** support accessing raw response + remove deprecated features ([#144](https://github.com/lithic-com/lithic-node/issues/144))

### Features

* allOf models now have toXxx methods to access the separate allOf models ([#147](https://github.com/lithic-com/lithic-node/issues/147)) ([0894926](https://github.com/lithic-com/lithic-node/commit/0894926d88998603601d3a6be48224c8e039237d))
* **api:** add card reissue shipping options ([#146](https://github.com/lithic-com/lithic-node/issues/146)) ([6994187](https://github.com/lithic-com/lithic-node/commit/6994187c7b7f0c0d01974b9847cb8e934a5bbbe5))
* **client:** support accessing raw response + remove deprecated features ([#144](https://github.com/lithic-com/lithic-node/issues/144)) ([e878150](https://github.com/lithic-com/lithic-node/commit/e87815013b4ad52e1679a6eee5b5646602cc0616))


### Documentation

* **readme:** minor updates ([#148](https://github.com/lithic-com/lithic-node/issues/148)) ([f8cb722](https://github.com/lithic-com/lithic-node/commit/f8cb722626e6bfa4d12ff43f09b9c8357365d132))


### Chores

* **internal:** conditionally include bin during build output ([#149](https://github.com/lithic-com/lithic-node/issues/149)) ([f40814b](https://github.com/lithic-com/lithic-node/commit/f40814b88c3b33895d136573b3935318f1a1edae))

## [0.24.7](https://github.com/lithic-com/lithic-node/compare/v0.24.6...v0.24.7) (2023-08-08)


### Features

* **api:** add carrier property to card create and reissue params ([#142](https://github.com/lithic-com/lithic-node/issues/142)) ([e4c2f80](https://github.com/lithic-com/lithic-node/commit/e4c2f80bc1ac9189d16e91ece605a3a2d0b7e2fc))
* **client:** detect browser usage ([#134](https://github.com/lithic-com/lithic-node/issues/134)) ([435048b](https://github.com/lithic-com/lithic-node/commit/435048b45406c186bd72335a0d915061c2d75212))
* **streaming:** add `.toReadableStream()` method ([#137](https://github.com/lithic-com/lithic-node/issues/137)) ([ef39493](https://github.com/lithic-com/lithic-node/commit/ef394938acfb064ab37d9cde87e27a846c9e9170))


### Documentation

* **api:** improve custom method arguments ([#136](https://github.com/lithic-com/lithic-node/issues/136)) ([4aac347](https://github.com/lithic-com/lithic-node/commit/4aac3476e39a399d50ed6b5362ecea29565b037a))
* **readme:** remove beta status + document versioning policy ([#133](https://github.com/lithic-com/lithic-node/issues/133)) ([025b4da](https://github.com/lithic-com/lithic-node/commit/025b4da0474f56f393c54a85ae56f28ad4d362c9))


### Chores

* **internal:** change jest exclude patterns ([#141](https://github.com/lithic-com/lithic-node/issues/141)) ([a05b1f5](https://github.com/lithic-com/lithic-node/commit/a05b1f531b570da0d5cd7b721625cb01b83c2449))
* **internal:** fix deno build ([#130](https://github.com/lithic-com/lithic-node/issues/130)) ([4c3f0ec](https://github.com/lithic-com/lithic-node/commit/4c3f0ec594f2a801817c7528fd61185fa7ecc102))
* **internal:** fix deno build ([#132](https://github.com/lithic-com/lithic-node/issues/132)) ([577285e](https://github.com/lithic-com/lithic-node/commit/577285efc167fd57168a8088c78410344330e94d))
* **internal:** remove deno build ([#135](https://github.com/lithic-com/lithic-node/issues/135)) ([0adca64](https://github.com/lithic-com/lithic-node/commit/0adca64e93ab0761720c165a0bfd7236b5e8bb91))
* **internal:** update eslint ([#139](https://github.com/lithic-com/lithic-node/issues/139)) ([f7f3958](https://github.com/lithic-com/lithic-node/commit/f7f3958985eaadf4f7b46ec16f0e96cba8e03ba1))
* **internal:** update tsconfig-paths dep ([#140](https://github.com/lithic-com/lithic-node/issues/140)) ([6a74bb0](https://github.com/lithic-com/lithic-node/commit/6a74bb0dd6891849c4d95a1758798bab0c52263c))
* **internal:** update typescript ([#138](https://github.com/lithic-com/lithic-node/issues/138)) ([f835405](https://github.com/lithic-com/lithic-node/commit/f8354056956cf8c58525307de363bcf09aa9ff55))

## [0.24.6](https://github.com/lithic-com/lithic-node/compare/v0.24.5...v0.24.6) (2023-08-01)


### Features

* **api:** updates ([#126](https://github.com/lithic-com/lithic-node/issues/126)) ([c3577a8](https://github.com/lithic-com/lithic-node/commit/c3577a8b6027462cad47ee3a5a0cf76ca8f0b8a5))


### Bug Fixes

* adjust typo of 'descisioning' to 'decisioning' ([#127](https://github.com/lithic-com/lithic-node/issues/127)) ([96dace8](https://github.com/lithic-com/lithic-node/commit/96dace804788f23c9703d40aa4de6304c7433e37))


### Chores

* **internal:** allow the build script to be run without yarn installed ([#124](https://github.com/lithic-com/lithic-node/issues/124)) ([6dfd64a](https://github.com/lithic-com/lithic-node/commit/6dfd64add41a376a54f973d26bc63cd87d3e9723))


### Refactors

* create build for deno.land ([#128](https://github.com/lithic-com/lithic-node/issues/128)) ([bb328f1](https://github.com/lithic-com/lithic-node/commit/bb328f1c4c1b98591b671bff98640e0b311163eb))

## [0.24.5](https://github.com/lithic-com/lithic-node/compare/v0.24.4...v0.24.5) (2023-07-29)


### Bug Fixes

* **client:** handle undefined process in more places ([#120](https://github.com/lithic-com/lithic-node/issues/120)) ([b7db3b0](https://github.com/lithic-com/lithic-node/commit/b7db3b0397992ef1027858254d879c49095d4afa))
* fix undefined message in errors ([#118](https://github.com/lithic-com/lithic-node/issues/118)) ([dbf75e1](https://github.com/lithic-com/lithic-node/commit/dbf75e16ae9351093cff9ee3d0e35480baf4d990))


### Chores

* **internal:** minor refactoring of client instantiation ([#121](https://github.com/lithic-com/lithic-node/issues/121)) ([295ce37](https://github.com/lithic-com/lithic-node/commit/295ce37d0c2703ef71cde77440f70682c1be9d22))


### Refactors

* use destructuring arguments in client constructor and respect false values ([#122](https://github.com/lithic-com/lithic-node/issues/122)) ([7541c30](https://github.com/lithic-com/lithic-node/commit/7541c3040af5b0a78b7f81b57f97fdb9dba129cd))

## [0.24.4](https://github.com/lithic-com/lithic-node/compare/v0.24.3...v0.24.4) (2023-07-27)


### Features

* **api:** add payment and external bank accounts resource ([#115](https://github.com/lithic-com/lithic-node/issues/115)) ([5e05974](https://github.com/lithic-com/lithic-node/commit/5e05974b8dd129ac703af0d26178593e55298458))

## [0.24.3](https://github.com/lithic-com/lithic-node/compare/v0.24.2...v0.24.3) (2023-07-21)


### Features

* **api:** add `with_content` param ([#112](https://github.com/lithic-com/lithic-node/issues/112)) ([ba96fbc](https://github.com/lithic-com/lithic-node/commit/ba96fbcc68f5ef843a88c193e12911c399bcc10b))
* **streaming:** make requests immediately throw an error if an aborted signal is passed in ([#113](https://github.com/lithic-com/lithic-node/issues/113)) ([954d123](https://github.com/lithic-com/lithic-node/commit/954d12398d7e20fa7dab8ab23da5cddd14071443))


### Bug Fixes

* **client:** fix errors with file uploads in the browser ([#110](https://github.com/lithic-com/lithic-node/issues/110)) ([9ec8513](https://github.com/lithic-com/lithic-node/commit/9ec8513c597391917abf90443e78f2a1b8fce37c))

## [0.24.2](https://github.com/lithic-com/lithic-node/compare/v0.24.1...v0.24.2) (2023-07-18)


### Features

* **api:** add event message attempts ([#108](https://github.com/lithic-com/lithic-node/issues/108)) ([6782634](https://github.com/lithic-com/lithic-node/commit/678263497e125daef1fea63bc7ea572bf2edfb7d))
* **client:** export ClientOptions interface ([#107](https://github.com/lithic-com/lithic-node/issues/107)) ([f3b95da](https://github.com/lithic-com/lithic-node/commit/f3b95da69ffdaec37bfd12b356ed935fa6b686b0))


### Bug Fixes

* fix error in environments without `TextEncoder` ([#103](https://github.com/lithic-com/lithic-node/issues/103)) ([7b52d28](https://github.com/lithic-com/lithic-node/commit/7b52d281622c7c041fdc4e470b2694ddf71660d8))
* fix export map order ([#106](https://github.com/lithic-com/lithic-node/issues/106)) ([f50c121](https://github.com/lithic-com/lithic-node/commit/f50c12199c0dfca9f33ddce3406d46c6b557355b))


### Chores

* **internal:** restructure code to stringify query ([#105](https://github.com/lithic-com/lithic-node/issues/105)) ([b0250e6](https://github.com/lithic-com/lithic-node/commit/b0250e6301534ad093c5b87d631ed4b08c189309))

## [0.24.1](https://github.com/lithic-com/lithic-node/compare/v0.24.0...v0.24.1) (2023-07-17)


### Features

* **api:** add more enum members to event types ([#97](https://github.com/lithic-com/lithic-node/issues/97)) ([f3d00ab](https://github.com/lithic-com/lithic-node/commit/f3d00aba092def3e5a0892a786b0629e95808f6f))
* **api:** no longer require `website_url` property on KYB object ([#101](https://github.com/lithic-com/lithic-node/issues/101)) ([e3ef210](https://github.com/lithic-com/lithic-node/commit/e3ef210fb4364c1c75627882ad7679b641431eec))


### Bug Fixes

* fix errors with "named" client export in CJS ([#100](https://github.com/lithic-com/lithic-node/issues/100)) ([21b5761](https://github.com/lithic-com/lithic-node/commit/21b5761ae9163457c0aab159a188f77e583bb920))


### Documentation

* **readme:** improvements to formatting code snippets ([#94](https://github.com/lithic-com/lithic-node/issues/94)) ([55fc71c](https://github.com/lithic-com/lithic-node/commit/55fc71c22f350698923d45410c6bbc52189af439))


### Chores

* **internal:** add helper function for b64 ([#98](https://github.com/lithic-com/lithic-node/issues/98)) ([0dff514](https://github.com/lithic-com/lithic-node/commit/0dff5145a8c60b9b9281a2e2221716daff5f1c0d))
* **internal:** let `toFile` helper accept promises to objects with name/type properties ([#99](https://github.com/lithic-com/lithic-node/issues/99)) ([a5b6bd2](https://github.com/lithic-com/lithic-node/commit/a5b6bd20b5e4c38443eb6486d1eaf2abbc5bd4c4))
* **internal:** remove unused streaming implementation ([#96](https://github.com/lithic-com/lithic-node/issues/96)) ([8f291b0](https://github.com/lithic-com/lithic-node/commit/8f291b0921fd91f9008d60a9a78129f7918e8ee1))

## [0.24.0](https://github.com/lithic-com/lithic-node/compare/v0.23.1...v0.24.0) (2023-07-12)


### ⚠ BREAKING CHANGES

* **api:** remove previous_auth_rule_tokens from auth rules ([#69](https://github.com/lithic-com/lithic-node/issues/69))
* import issue with ESM ([#67](https://github.com/lithic-com/lithic-node/issues/67))

### Features

* **api:** add `state` query param for cards ([#75](https://github.com/lithic-com/lithic-node/issues/75)) ([c96b7c2](https://github.com/lithic-com/lithic-node/commit/c96b7c2d89d5d2cec11f041e7892641130fd94b9))
* **api:** add digital wallet tokenization result event type ([#78](https://github.com/lithic-com/lithic-node/issues/78)) ([b19aa40](https://github.com/lithic-com/lithic-node/commit/b19aa4062089e9462e19f93bf9ab047e722048e0))
* **client:** add support for `defaultQuery` option ([#65](https://github.com/lithic-com/lithic-node/issues/65)) ([7717bab](https://github.com/lithic-com/lithic-node/commit/7717bab9ac29d6ec13e940502afb6f9c8133c86c))
* **client:** add support for passing a `signal` request option ([#93](https://github.com/lithic-com/lithic-node/issues/93)) ([282b130](https://github.com/lithic-com/lithic-node/commit/282b130e721038fbc4da5592c73ef644d59d3498))
* **client:** improve timeout handling to reuse agent ([#85](https://github.com/lithic-com/lithic-node/issues/85)) ([4234475](https://github.com/lithic-com/lithic-node/commit/42344759b3832c840cba25b19993b03abbb3ab5a))
* **client:** support passing a custom `fetch` function ([#89](https://github.com/lithic-com/lithic-node/issues/89)) ([31f7043](https://github.com/lithic-com/lithic-node/commit/31f70434f53a7383eed2ae2760797693cc489f71))


### Bug Fixes

* **client:** properly handle multi-byte characters in Content-Length ([#90](https://github.com/lithic-com/lithic-node/issues/90)) ([2b5b8a4](https://github.com/lithic-com/lithic-node/commit/2b5b8a4e2b2e858cfa579c6cabaefc75528179d1))
* **examples:** avoid swallowing errors in example scripts ([#87](https://github.com/lithic-com/lithic-node/issues/87)) ([eb99d8b](https://github.com/lithic-com/lithic-node/commit/eb99d8be2355cdb54e138e930cc92c8fab8d7152))
* fix errors in package source files when users go to definition in VSCode ([#84](https://github.com/lithic-com/lithic-node/issues/84)) ([b5a5187](https://github.com/lithic-com/lithic-node/commit/b5a518700d03715ccfc1b82469bc4c2a98d11292))
* import issue with ESM ([#67](https://github.com/lithic-com/lithic-node/issues/67)) ([1f4dd35](https://github.com/lithic-com/lithic-node/commit/1f4dd353fc819f15b85d3d882cdf79d9b1d686c4))
* include README.md, LICENSE and CHANGELOG.md in published package ([#81](https://github.com/lithic-com/lithic-node/issues/81)) ([67322a5](https://github.com/lithic-com/lithic-node/commit/67322a511ae239c13b3244f36d847da36f7468b0))
* **streaming:** do not abort successfully completed streams ([#92](https://github.com/lithic-com/lithic-node/issues/92)) ([055c148](https://github.com/lithic-com/lithic-node/commit/055c148e1805b8d447942e12d3b9f95136d9d4e1))
* **streaming:** fix response body streaming in non-Chrome environments ([#86](https://github.com/lithic-com/lithic-node/issues/86)) ([19dac17](https://github.com/lithic-com/lithic-node/commit/19dac1730b35a6ffdb77dcd4d04ec53a5d3deb99))
* **streaming:** polyfill ReadableStream async iterator and text decoding ([#80](https://github.com/lithic-com/lithic-node/issues/80)) ([e9284dd](https://github.com/lithic-com/lithic-node/commit/e9284dd96f35199bc14b126c4a7e5deb670c3b01))
* support `PromiseLike` input to `toFile` ([#83](https://github.com/lithic-com/lithic-node/issues/83)) ([042d985](https://github.com/lithic-com/lithic-node/commit/042d985831d04b41ceec9b90c1774d30374660e3))


### Chores

* **internal:** fix release please version config ([#79](https://github.com/lithic-com/lithic-node/issues/79)) ([b5e66bd](https://github.com/lithic-com/lithic-node/commit/b5e66bdf63b4561cce18840b5a4ffb7ec6ba2203))
* **internal:** fix tsc usage ([#71](https://github.com/lithic-com/lithic-node/issues/71)) ([43aaf98](https://github.com/lithic-com/lithic-node/commit/43aaf98876beb40deb11fdb907d285a9fad763e8))
* set `noEmit: true` in `tsconfig.json`, since it's for typechecking only ([#76](https://github.com/lithic-com/lithic-node/issues/76)) ([d8af616](https://github.com/lithic-com/lithic-node/commit/d8af616285b143e4c70fbb626b60f6df22893822))


### Refactors

* **api:** remove previous_auth_rule_tokens from auth rules ([#69](https://github.com/lithic-com/lithic-node/issues/69)) ([7b02c26](https://github.com/lithic-com/lithic-node/commit/7b02c269b4df76cae2ff8b33aa2469fde54a6e13))
* improve streaming implementation ([#82](https://github.com/lithic-com/lithic-node/issues/82)) ([3461f73](https://github.com/lithic-com/lithic-node/commit/3461f732576536dfe007020100c592be75326226))
* mark `.responseHeaders` and `.response` as deprecated ([#73](https://github.com/lithic-com/lithic-node/issues/73)) ([3948d6c](https://github.com/lithic-com/lithic-node/commit/3948d6c46a5be7e2eff9377e81fa86393d196279))
* move to src directory, improve ecosystem compatibility ([#63](https://github.com/lithic-com/lithic-node/issues/63)) ([cb34e4d](https://github.com/lithic-com/lithic-node/commit/cb34e4da686179f37366514429e894c003c205ff))
* **streaming:** make response body streaming polyfill more spec-compliant ([#88](https://github.com/lithic-com/lithic-node/issues/88)) ([4d39ed3](https://github.com/lithic-com/lithic-node/commit/4d39ed3957843c509432dc7762b019c40d518251))


### Documentation

* **api.md:** add context to types exported in a different resource ([#77](https://github.com/lithic-com/lithic-node/issues/77)) ([f9e2369](https://github.com/lithic-com/lithic-node/commit/f9e23691f1491ff4706c060e0a728bdd1d80664b))
* **api.md:** fix links not referencing `src` directory ([#66](https://github.com/lithic-com/lithic-node/issues/66)) ([92ce20f](https://github.com/lithic-com/lithic-node/commit/92ce20fa304f13ea677db8880ae55ac482cff3dd))
* **client:** improve documentation for client options ([#68](https://github.com/lithic-com/lithic-node/issues/68)) ([6bf3856](https://github.com/lithic-com/lithic-node/commit/6bf38561198a3f1378a2c37634d8c6ae20cb100a))
* **readme:** minor improvements ([#91](https://github.com/lithic-com/lithic-node/issues/91)) ([589416b](https://github.com/lithic-com/lithic-node/commit/589416b8cec33efd552976371afe4a1a30336971))

## [0.23.1](https://github.com/lithic-com/lithic-node/compare/v0.23.0...v0.23.1) (2023-06-30)


### Bug Fixes

* **types:** remove incorrect duplicated `Promise` from some return types ([#59](https://github.com/lithic-com/lithic-node/issues/59)) ([60a0994](https://github.com/lithic-com/lithic-node/commit/60a0994c47fe51997e36b4d8cbf42965757048f5))


### Documentation

* **api.md:** minor restructuring ([#61](https://github.com/lithic-com/lithic-node/issues/61)) ([e812012](https://github.com/lithic-com/lithic-node/commit/e812012d5b3bf9c321636b9ea6eb8f30e96fb8a7))

## [0.23.0](https://github.com/lithic-com/lithic-node/compare/v0.22.0...v0.23.0) (2023-06-29)


### ⚠ BREAKING CHANGES

* **types:** singularize array item types ([#51](https://github.com/lithic-com/lithic-node/issues/51))

### Features

* support ESM and web platform runtimes; easier file uploads ([#54](https://github.com/lithic-com/lithic-node/issues/54)) ([fbd72c9](https://github.com/lithic-com/lithic-node/commit/fbd72c983cfb10390b220c071b055fb0fdb17717))
* **types:** export nested types through the root client export ([#49](https://github.com/lithic-com/lithic-node/issues/49)) ([461c917](https://github.com/lithic-com/lithic-node/commit/461c91799409e2838f2608d92e5d24b252cf3e9b))


### Bug Fixes

* **form-data:** strip out undefined properties ([#47](https://github.com/lithic-com/lithic-node/issues/47)) ([537a86f](https://github.com/lithic-com/lithic-node/commit/537a86fe9485bd018880eb320038d9a33268776c))


### Refactors

* **types:** singularize array item types ([#51](https://github.com/lithic-com/lithic-node/issues/51)) ([9256ccb](https://github.com/lithic-com/lithic-node/commit/9256ccb20acf4f15f5fb723e8173f1066e073d69))


### Styles

* minor reordering of types and properties ([#55](https://github.com/lithic-com/lithic-node/issues/55)) ([3a749fe](https://github.com/lithic-com/lithic-node/commit/3a749fe4bdc2eb3c7f63e583f04dd1141f609167))


### Chores

* speed up build script slightly ([#56](https://github.com/lithic-com/lithic-node/issues/56)) ([f717247](https://github.com/lithic-com/lithic-node/commit/f7172470b14655fccfc6779e276ec89e6ea6bdf1))


### Documentation

* **api.md:** fix custom methods section listing too many methods ([#53](https://github.com/lithic-com/lithic-node/issues/53)) ([ccca3c8](https://github.com/lithic-com/lithic-node/commit/ccca3c8caf330ecfe792f84301e6c217341ceaaf))
* **api:** update account limits docstrings ([#50](https://github.com/lithic-com/lithic-node/issues/50)) ([3125649](https://github.com/lithic-com/lithic-node/commit/31256490143a5292d6d31dc89a090c0ff89ca6d8))
* **api:** update limits docstrings ([#52](https://github.com/lithic-com/lithic-node/issues/52)) ([12f07f2](https://github.com/lithic-com/lithic-node/commit/12f07f2eed8b137b3efa496f23f708dbe4493ba5))
* rearrange sections in api.md ([#57](https://github.com/lithic-com/lithic-node/issues/57)) ([9c59157](https://github.com/lithic-com/lithic-node/commit/9c59157cee15ba1b7125cc36ff9eb6a29dc779ee))

## [0.22.0](https://github.com/lithic-com/lithic-node/compare/v0.21.0...v0.22.0) (2023-06-19)


### ⚠ BREAKING CHANGES

* drop official support for EOL Node versions (Node 12, 13, 14, 15) ([#44](https://github.com/lithic-com/lithic-node/issues/44))

### Bug Fixes

* **internal:** improve stream cancellation handling of abort controllers ([#43](https://github.com/lithic-com/lithic-node/issues/43)) ([5ce8f9c](https://github.com/lithic-com/lithic-node/commit/5ce8f9c6d315946803ffe5de65bd58d70b96f242))


### Refactors

* move error type definitions to error.ts ([#40](https://github.com/lithic-com/lithic-node/issues/40)) ([55507d6](https://github.com/lithic-com/lithic-node/commit/55507d6b06ace054b7125cb1972517970f2b935d))


### Documentation

* **api:** clarify dispute evidence filename docstring ([#42](https://github.com/lithic-com/lithic-node/issues/42)) ([e56cb1b](https://github.com/lithic-com/lithic-node/commit/e56cb1b2734880474901e90aea954a4074f18eca))
* drop official support for EOL Node versions (Node 12, 13, 14, 15) ([#44](https://github.com/lithic-com/lithic-node/issues/44)) ([cb3e710](https://github.com/lithic-com/lithic-node/commit/cb3e710fa49b137355ff59f524b4ab811c715eeb))


### Build System

* add `.github` folder to `.npmignore` ([#45](https://github.com/lithic-com/lithic-node/issues/45)) ([b536747](https://github.com/lithic-com/lithic-node/commit/b536747a7ad41f45b078b4b28231281168ac2612))

## [0.21.0](https://github.com/lithic-com/lithic-node/compare/v0.20.1...v0.21.0) (2023-06-15)


### ⚠ BREAKING CHANGES

* **api:** remove avs_type property, add dispute evidence filename, and mark properties nullable ([#38](https://github.com/lithic-com/lithic-node/issues/38))

### Features

* **api:** remove avs_type property, add dispute evidence filename, and mark properties nullable ([#38](https://github.com/lithic-com/lithic-node/issues/38)) ([ba61e63](https://github.com/lithic-com/lithic-node/commit/ba61e63bab2ef2fb3cc92596c440e3a03b4eb132))


### Documentation

* point to github repo instead of email contact ([#35](https://github.com/lithic-com/lithic-node/issues/35)) ([4e91480](https://github.com/lithic-com/lithic-node/commit/4e91480f372da5a011894c012e51d1b75f8ab053))


### Chores

* **internal:** improve SSE decoding of lines ([#36](https://github.com/lithic-com/lithic-node/issues/36)) ([300a3b5](https://github.com/lithic-com/lithic-node/commit/300a3b5f1de1c32645dbce52cd4d37223ea32947))

## [0.20.1](https://github.com/lithic-com/lithic-node/compare/lithic-v0.20.0...lithic-v0.20.1) (2023-06-12)


### Features

* **client:** add support for specifying client-level default headers ([#29](https://github.com/lithic-com/lithic-node/issues/29)) ([f0134a0](https://github.com/lithic-com/lithic-node/commit/f0134a0d5a0a486aad648bb3a1b78cd6e95c4389))


### Bug Fixes

* **client:** handle trailing slash in base url properly ([#25](https://github.com/lithic-com/lithic-node/issues/25)) ([1362c29](https://github.com/lithic-com/lithic-node/commit/1362c297e858ac82d5b29e3a86e04b4fa49c831a))

## [0.20.0](https://github.com/lithic-com/lithic-node/compare/lithic-v0.19.0...lithic-v0.20.0) (2023-05-12)

### ⚠ BREAKING CHANGES

- **api:** replace `transaction_token` param in favour of `transaction_tokens` ([#17](https://github.com/lithic-com/lithic-node/issues/17))

### Refactors

- **api:** replace `transaction_token` param in favour of `transaction_tokens` ([#17](https://github.com/lithic-com/lithic-node/issues/17)) ([afdfa1f](https://github.com/lithic-com/lithic-node/commit/afdfa1f0c0b3b3d03a823b78ebea7a3d40fbb2a3))

## [0.19.0](https://github.com/lithic-com/lithic-node/compare/lithic-v0.18.0...lithic-v0.19.0) (2023-05-12)

### ⚠ BREAKING CHANGES

- rename `event_types[]` param to `event_types` ([#13](https://github.com/lithic-com/lithic-node/issues/13))
