# SaluLink Chronic Treatment App

A comprehensive medical documentation and management application designed to help medical specialists document, code, and manage chronic cardiovascular and endocrine system conditions with full Prescribed Minimum Benefit (PMB) compliance.

## 🏥 Overview

The SaluLink Chronic Treatment App integrates two core AI models:

- **ClinicalBERT** — analyzes clinical notes to detect conditions from patient assessments
- **Authi 1.0** — manages ICD-10 code mapping, PMB treatment basket selection, and medication coverage validation

## ✨ Features

### Core Functionality

- **Patient Note Analysis**: AI-powered analysis of patient notes using ClinicalBERT
- **ICD-10 Code Mapping**: Automatic mapping of conditions to ICD-10 codes
- **PMB Compliance**: Full compliance with Prescribed Minimum Benefits
- **Treatment Protocols**: Diagnostic and ongoing management basket selection
- **Medicine Recommendations**: Plan-specific medication recommendations
- **Evidence Management**: Upload and manage treatment evidence
- **Claim Generation**: Export PMB-compliant claim documents

### Supported Conditions

**Cardiovascular:**

- Cardiac Failure
- Cardiomyopathy
- Coronary Artery Disease
- Dysrhythmias
- Haemophilia
- Hyperlipidaemia
- Hypertension

**Endocrine:**

- Diabetes Insipidus
- Diabetes Mellitus Type 1
- Diabetes Mellitus Type 2

### Medical Aid Plans

- CORE
- PRIORITY
- SAVER
- EXECUTIVE
- COMPREHENSIVE

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd salulink-chronic-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
salulink-chronic-app/
├── src/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   │   ├── Sidebar.tsx
│   │   ├── PatientNotesInput.tsx
│   │   ├── ConditionConfirmation.tsx
│   │   └── AuthiBranding.tsx
│   ├── services/            # Business logic services
│   │   ├── dataService.ts
│   │   ├── clinicalBERTService.ts
│   │   └── authiService.ts
│   ├── types/               # TypeScript type definitions
│   └── lib/                 # Utility functions
├── data/                    # CSV data files
│   ├── Cardiovascular CONDITIONS.csv
│   ├── Endocrine CONDITIONS.csv
│   ├── Cardiovascular TREATMENT.csv
│   ├── Endocrine TREATMENT.csv
│   ├── Cardiovascular MEDICINE.csv
│   └── Endocrine MEDICINE.csv
├── clinicalBERT/            # ClinicalBERT AI model
└── public/                  # Static assets
```

## 🔧 Technology Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data Processing**: Papa Parse (CSV parsing)
- **AI Integration**: ClinicalBERT (Python)
- **State Management**: React Hooks

## 📊 Data Structure

The application uses structured CSV datasets:

### Conditions Dataset

- Condition name
- ICD-10 code
- ICD-10 description

### Treatment Dataset

- Diagnostic procedures and codes
- Ongoing management procedures
- Coverage limits per year
- Specialist coverage

### Medicine Dataset

- Medicine class and active ingredient
- Claimable Daily Amount (CDA) by plan
- Medicine name and strength

## 🔄 Workflow

1. **Patient Input**: Doctor enters patient notes
2. **Analysis**: ClinicalBERT analyzes notes for conditions
3. **Confirmation**: Doctor confirms suggested condition
4. **ICD-10 Mapping**: Authi 1.0 maps to ICD-10 codes
5. **Treatment Selection**: Choose diagnostic and ongoing treatments
6. **Evidence Upload**: Upload supporting documentation
7. **Medicine Selection**: Select appropriate medications
8. **Claim Generation**: Generate PMB-compliant claim

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

The project uses:

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Tailwind CSS for styling

## 🤖 AI Integration

### ClinicalBERT

- Analyzes clinical notes
- Identifies potential conditions
- Provides confidence scores
- Extracts relevant medical terms

### Authi 1.0

- ICD-10 code mapping
- PMB compliance validation
- Treatment protocol matching
- Medicine coverage validation

## 📋 PMB Compliance

The application ensures full compliance with:

- Prescribed Minimum Benefits
- Medical aid plan coverage
- Treatment basket limits
- Medicine coverage validation
- Evidence requirements

## 🔒 Security & Privacy

- Patient data is processed locally
- No data is sent to external servers
- HIPAA-compliant data handling
- Secure file uploads

## 📈 Future Enhancements

- [ ] Advanced ClinicalBERT integration
- [ ] Real-time collaboration
- [ ] Mobile app version
- [ ] Integration with medical aid systems
- [ ] Advanced analytics dashboard
- [ ] Multi-language support

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:

- Email: <support@salulink.com>
- Documentation: [docs.salulink.com](https://docs.salulink.com)
- Issues: [GitHub Issues](https://github.com/salulink/chronic-app/issues)

---

**Note**: This application does not submit requests to medical aids directly. All claims must be submitted through official medical aid channels.
