# dsh-legal-clause

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC डिफ़ॉल्ट मोड समर्थित) · Node `^24.22.3 || >=26.13.1` · केवल स्थानीय भंडारण, शून्य नेटवर्क

![dsh-legal-clause टूल परिणाम कार्ड](docs/assets/dsh-legal-clause-tool-card-2026-12-13.png)

## अवलोकन

`dsh-legal-clause` DeepSeek Harness के लिए स्थानीय अनुबंध खंड-वृक्ष पार्सर और Playbook कवरेज प्लगइन है। यह संख्यांकित सादे-पाठ अनुबंधों को खंड वृक्ष में विभाजित करता है, अंतर्निहित 12-कुंजी या कस्टम Playbook से मैप करता है, अनुपलब्ध/अवर्गीकृत (`unresolved`) खंडों व संख्या अखंडता त्रुटियों को चिह्नित करता है, और SHA-256 JSON निर्यात व 28-नियम टेक-ट्रांसफ़र इंजन प्रदान करता है।

## त्वरित शुरुआत

1. प्लगइन इंस्टॉल करें:

```sh
dsh plugin --profile web add dsh-legal-clause
```

2. बंडल किए गए नमूने से सत्यापित करें:

```sh
pnpm build && node samples/quickstart/run.mjs --check
```

> **प्रारूप सूचना**: केवल UTF-8 सादा पाठ स्वीकार करता है (PDF को पहले पाठ में बदलें)। अनइंस्टॉल: `dsh plugin --profile web remove dsh-legal-clause`।

## मुख्य क्षमताएँ

- **खंड वृक्ष पार्सिंग और भंडारण**: `legal_clause_tree` खंडों को पार्स कर स्थानीय `legal_clause` डोमेन में सहेजता है (`E_CLAUSE_TREE_INVALID`)।
- **अंतर्निहित 12-कुंजी और कस्टम Playbook**: जोखिम, नियंत्रण, वाणिज्यिक और निष्पादन की 12 कुंजियाँ तथा `legal_playbook_register` से कस्टम संस्करण।
- **संख्या अखंडता व स्टेटलेस कवरेज**: `legal_clause_integrity` डुप्लिकेट, गैप, क्रम भंग व >5000 (`E_CLAUSE_NUMBER_RANGE`) जांचता है; `legal_coverage_check` बिना भंडारण कवरेज जांचता है।
- **सत्यापन योग्य JSON निर्यात**: `legal_export_tree` `sha256` के साथ `exports/<contract_id>.json` लिखता है।

## यह कैसे काम करता है

![dsh-legal-clause वर्कफ़्लो आरेख](docs/assets/dsh-legal-clause-flow-v5-light.svg)

UTF-8 अनुबंध पाठ को खंड वृक्ष में पार्स कर Playbook मैपिंग व संख्या जांच चलाई जाती है और आवश्यकतानुसार `legal_clause` डोमेन व JSON में सहेजा जाता है।

![dsh-legal-clause त्वरित शुरुआत आउटपुट](docs/assets/quickstart.png)

## कमांड, टूल और UI

7 स्थानीय टूल पंजीकृत करता है:

| टूल | जोखिम स्तर | विवरण |
|---|---|---|
| `legal_playbook` | R0 केवल-पठन | अंतर्निहित 12-कुंजी Playbook देखें |
| `legal_clause_tree` | R1 स्थानीय लेखन | खंड वृक्ष पार्स करें और `contracts` में सहेजें |
| `legal_playbook_register` | R1 स्थानीय लेखन | कस्टम संस्करणित Playbook पंजीकृत करें |
| `legal_playbook_check` | R0 केवल-पठन | सहेजे गए अनुबंध के `present` / `missing` / `coverage` जांचें |
| `legal_export_tree` | R1 स्थानीय लेखन | `exports/<contract_id>.json` व `sha256` निर्यात करें |
| `legal_clause_integrity` | R0 केवल-पठन | डुप्लिकेट, अनुपस्थित, क्रम-भंग व सीमा-बाहर संख्या जांचें |
| `legal_coverage_check` | R0 केवल-पठन | सादे पाठ पर स्टेटलेस कवरेज जांच |

पूर्ण विवरण [docs/configuration.md](docs/configuration.md) में देखें।

## कॉन्फ़िगरेशन

कोई Schemastery कुंजी आवश्यक नहीं है। `DSH_CLAUSE_HOME` और `DSH_HOME` से भंडारण पथ नियंत्रित करें। विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **स्थानीय और शून्य नेटवर्क**: कोई नेटवर्क या LLM कॉल नहीं; केवल `DSH_CLAUSE_HOME` और `legal_clause` डोमेन में लिखता है।
- **दायरा**: केवल UTF-8 सादा पाठ (अनुशंसित ≤1 MB); यह कानूनी सलाह नहीं है।

## संगतता

| आयाम | आवश्यकता |
|---|---|
| DeepSeek Harness | `>=0.4.0-rc.1 <0.5.0-0` (`0.4.1-alpha.1` PTC डिफ़ॉल्ट मोड समर्थित) |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| होस्ट सेवाएँ | `tools`, `storageDomain` |
| रनटाइम निर्भरताएँ | `fflate 0.8.4`, `zod 4.6.6` |

## विस्तार और उन्नत उपयोग

- **कस्टम Playbook**: `legal_playbook_register` से उद्योग-विशिष्ट सूचियाँ प्रबंधित करें।
- **स्टेटलेस प्री-चेक**: सहेजने से पहले `legal_clause_integrity` और `legal_coverage_check` चलाएँ।

## सामान्य प्रश्न

**क्या 12 कुंजियों से मेल न खाने वाले खंड खो जाते हैं?**
नहीं, वे `unresolved` के अंतर्गत वृक्ष में सुरक्षित रहते हैं।

**`E_CLAUSE_NUMBER_RANGE` क्यों आता है?**
पंक्ति की शुरुआत में वर्षों (`2026.`) को खंड संख्या मानने से रोकने के लिए 5000 से अधिक संख्या अस्वीकार की जाती है।

## पारिस्थितिकी तंत्र और अंतर-संचालनीयता

`legal_*` नेमस्पेस और `legal_clause` डोमेन उपयोग करता है तथा `dsh-legal-intake`, `dsh-contract-suite` व `dsh-contract-stance` के साथ जुड़ता है। पूरा कैटलॉग [docs/family.md](docs/family.md) में देखें।

## विकास और लाइसेंस

```sh
pnpm install --frozen-lockfile
pnpm run check
pnpm run build
node samples/quickstart/run.mjs --check
```

[Apache License 2.0](LICENSE) के तहत लाइसेंस प्राप्त।
