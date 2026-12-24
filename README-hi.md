# dsh-legal-clause

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) · [English](README-en.md)

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node `>=24.9.0 <25` · Local storage only, no network calls, no model calls
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **7,107** (2026-10-31 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-legal-clause); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

![dsh-legal-clause tool result card screenshot](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## अवलोकन

`dsh-legal-clause` DeepSeek Harness के लिए एक स्थानीय अनुबंध खंड-वृक्ष पार्सर और प्लेबुक कवरेज प्लगइन है। यह क्रमांकित सादे-टेक्स्ट अनुबंधों (`1.`, `1.2`, `1)`) को संरचित खंड वृक्ष में विभाजित करता है, खंडों को अंतर्निहित 12-कुंजी प्लेबुक (या कस्टम संस्करणित प्लेबुक) पर मैप करता है, लापता/अनसुलझे खंडों और क्रमांकन अखंडता समस्याओं की रिपोर्ट करता है, और SHA-256 JSON निर्यात के साथ परिणामों को स्थानीय `legal_clause` संग्रहण डोमेन में संग्रहीत करता है।

## त्वरित प्रारंभ

1. प्लगइन इंस्टॉल करें:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. न्यूनतम कॉन्फ़िगरेशन (`cordis.patch.yml`, होस्ट `tools` और `storageDomain` सेवाओं की आवश्यकता है):

```yaml
- insert:
    - id: dsh-legal-clause
      name: dsh-legal-clause
```

3. शामिल नमूने के साथ सत्यापित करें:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

`dsh plugin --profile web remove dsh-legal-clause` से अनइंस्टॉल करें।

## मुख्य क्षमताएं

- **खंड वृक्ष पार्सिंग और संग्रहण**: `legal_clause_tree` क्रमांकित पंक्तियों को पदानुक्रम में विभाजित करता है, नोड्स को 12 कुंजियों या `unresolved` पर मैप करता है, और `legal_clause` v1 `contracts` तालिका में रिकॉर्ड सहेजता है (`E_CLAUSE_TREE_INVALID` के साथ fail-closed)।
- **अंतर्निहित 12-कुंजी और कस्टम प्लेबुक**: जोखिम (`confidentiality`, `liability`, `indemnity`), नियंत्रण (`termination`, `assignment`, `governing_law`, `dispute`), वाणिज्यिक (`payment`, `price_adjustment`, `ip`), और प्रदर्शन (`warranty`, `data_protection`) में 12 कुंजियां शामिल हैं, साथ ही कस्टम संस्करणित प्लेबुक के लिए `legal_playbook_register`।
- **क्रमांकन अखंडता और स्टेटलेस कवरेज**: `legal_clause_integrity` डुप्लिकेट, अंतराल, क्रम से बाहर के खंडों और >5000 संख्याओं (`E_CLAUSE_NUMBER_RANGE`) का पता लगाता है; `legal_coverage_check` संग्रहण में लिखे बिना सादे टेक्स्ट की जांच करता है।
- **सत्यापन योग्य JSON निर्यात**: `legal_export_tree` `sha256` और सख्त `[A-Za-z0-9._-]{1,120}` फ़ाइलनाम जांच के साथ `exports/<contract_id>.json` लिखता है।

## यह कैसे काम करता है

![dsh-legal-clause workflow diagram](docs/assets/dsh-legal-clause-flow-v5-light.svg)

सादे UTF-8 अनुबंध टेक्स्ट को क्रमांकित खंड वृक्ष में पार्स किया जाता है, सक्रिय प्लेबुक और क्रमांकन अखंडता नियमों के विरुद्ध जांचा जाता है, वैकल्पिक रूप से स्थानीय `legal_clause` डोमेन में संग्रहीत किया जाता है, और मांग पर JSON में निर्यात किया जाता है।

![dsh-legal-clause quickstart terminal output](docs/assets/quickstart.png)

## कमांड, टूल और UI

यह बिना किसी स्लैश कमांड, वेब रूट या क्लाइंट UI स्लॉट वाला होस्ट-ओनली टूल प्लगइन है। यह 7 टूल पंजीकृत करता है:

| टूल | जोखिम स्तर | विवरण |
|---|---|---|
| `legal_playbook` | R0 केवल-पठन | अंतर्निहित 12-कुंजी प्लेबुक लौटाता है |
| `legal_clause_tree` | R1 स्थानीय लेखन | क्रमांकित खंडों को पार्स करता है, कुंजियां मैप करता है और `contracts` में संग्रहीत करता है |
| `legal_playbook_register` | R1 स्थानीय लेखन | `playbooks` में एक कस्टम संस्करणित प्लेबुक पंजीकृत करता है |
| `legal_playbook_check` | R0 केवल-पठन | संग्रहीत अनुबंध के लिए `present`, `missing`, और `coverage` का मूल्यांकन करता है |
| `legal_export_tree` | R1 स्थानीय लेखन | `sha256` के साथ खंड वृक्ष को `exports/<contract_id>.json` में निर्यात करता है |
| `legal_clause_integrity` | R0 केवल-पठन | डुप्लिकेट, लापता, क्रम से बाहर और सीमा से बाहर की खंड संख्याओं की जांच करता है |
| `legal_coverage_check` | R0 केवल-पठन | सादे अनुबंध टेक्स्ट पर स्टेटलेस प्लेबुक कवरेज चलाता है |

पैरामीटर और त्रुटि कोड के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

कोई Schemastery कॉन्फ़िगरेशन कुंजी आवश्यक नहीं है। संग्रहण और निर्यात पथ नियंत्रित करने के लिए `DSH_CLAUSE_HOME` (डिफ़ॉल्ट `$DSH_HOME/storages/dsh-legal-clause`) और `DSH_HOME` का उपयोग करें। पूर्ण संदर्भ के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएं, अनुमतियां और ज्ञात सीमाएं

- **केवल-स्थानीय और शून्य नेटवर्क**: कोई नेटवर्क या LLM कॉल नहीं करता; मूल फ़ाइलों को संशोधित किए बिना केवल `DSH_CLAUSE_HOME` और `legal_clause` संग्रहण डोमेन के भीतर लिखता है।
- **इनपुट सीमाएं**: केवल UTF-8 सादा टेक्स्ट स्वीकार करता है (अनुशंसित ≤1 MB) और PDF या DOCX बाइनरी को सीधे पार्स नहीं करता।
- **समीक्षा दायरा**: केवल नियतात्मक संरचनात्मक और कीवर्ड मैपिंग; परिणाम कानूनी समीक्षा में सहायता करते हैं और कानूनी सलाह नहीं हैं।

## संगतता

| आयाम | आवश्यकता |
|---|---|
| DeepSeek Harness | `>=0.4.0-alpha.1 <0.5.0-0` |
| Node.js | `>=24.9.0 <25` |
| होस्ट सेवाएं | `tools`, `storageDomain` |
| रनटाइम निर्भरताएं | `fflate 0.8.4`, `zod 4.6.6` |

## एक्सटेंशन और उन्नत उपयोग

- **कस्टम डोमेन प्लेबुक**: `legal_playbook_register` के माध्यम से खरीद, SaaS, या गोपनीयता अनुबंधों के लिए संस्करणित प्लेबुक पंजीकृत करें, फिर `legal_playbook_check` के साथ संग्रहीत अनुबंधों की पुनः जांच करें।
- **स्टेटलेस पूर्व-जांच**: क्रमांकन त्रुटियों को जल्दी पकड़ने के लिए अनुबंध सहेजने से पहले `legal_clause_integrity` और `legal_coverage_check` चलाएं।

## सामान्य प्रश्न

**क्या जो खंड 12 अंतर्निहित कुंजियों से मेल नहीं खाते, वे हटा दिए जाते हैं?**  
नहीं। वे पार्स किए गए वृक्ष में बने रहते हैं और मानवीय समीक्षा के लिए `unresolved` के अंतर्गत सूचीबद्ध होते हैं।

**`legal_clause_integrity` `E_CLAUSE_NUMBER_RANGE` क्यों उठाता है?**  
पंक्ति की शुरुआत में वर्षों (जैसे `2026.`) या संख्यात्मक राशियों को खंड ID के रूप में गलत पढ़े जाने से रोकने के लिए 5000 से अधिक की खंड संख्याओं को अस्वीकार कर दिया जाता है।

**मैं परीक्षण के दौरान संग्रहण को कैसे अलग करूँ?**  
परीक्षण चलाने से पहले `DSH_CLAUSE_HOME` या `DSH_HOME` को एक अस्थायी निर्देशिका पर इंगित करें।

## इकोसिस्टम और अंतरसंचालनीयता

- `legal_*` टूल नेमस्पेस और एक पृथक `legal_clause` (v1) संग्रहण डोमेन का उपयोग करता है। [dsh-legal-intake](https://github.com/PerryLink/dsh-legal-intake), [dsh-contract-suite](https://github.com/PerryLink/dsh-contract-suite), और [dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance) के साथ मिलकर काम करता है।
- पूर्ण 99-प्लगइन PerryLink DSH कैटलॉग के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

`pnpm run check` `lint`, `typecheck`, `test`, और `gate:sku10` चलाता है। [Apache License 2.0](LICENSE) के तहत लाइसेंस प्राप्त (`NOTICE` और `THIRD-PARTY-NOTICES` भी देखें)। सामुदायिक प्लगइन, DeepSeek से संबद्ध नहीं।

<!-- automd:footer -->
<!-- /automd:footer -->
