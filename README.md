# HemoNet - AI-Powered Intracranial Hemorrhage Detection

HemoNet is a web application that compares two state-of-the-art deep learning models — ResNet50 (Transfer Learning) and a Custom CNN — to help radiologists identify intracranial hemorrhages from head CT scans. The models are trained on a balanced dataset and validated on real clinical images.

## Features

- **Dual Model Comparison**: Compare predictions from ResNet50 and Custom CNN models
- **Real-time Analysis**: Upload up to 16 CT scan images for instant analysis
- **Model Metrics**: View detailed performance metrics (accuracy, precision, recall, F1 score, AUC-ROC)
- **Responsive Design**: Mobile-friendly interface with dark mode support
- **Visualization**: Interactive results table with confidence scores and progress bars

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: PostgreSQL (via Drizzle ORM)

## Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd js-mastery
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode
Start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

### Production Build
Build the application for production:
```bash
npm run build
```

### Start Production Server
After building, start the production server:
```bash
npm run start
```
The application will be available at `http://localhost:3000`.

### Linting
Run ESLint to check code quality:
```bash
npm run lint
```

## Usage

1. Navigate to the application in your browser
2. Upload CT scan images (PNG or DICOM format, up to 16 images)
3. Click "Analyze Images" to process the uploads
4. View the results comparing both models' predictions
5. Review detailed metrics and confidence scores

## Model Information

- **ResNet50**: Transfer learning model with 93.3% accuracy
- **Custom CNN**: Built from scratch with 90.0% accuracy

Both models provide confidence scores and predictions for each uploaded image.

## Important Notes

- **For Research Purposes Only**: This application is not intended for clinical diagnosis without radiologist review.
- **Data Privacy**: Ensure all uploaded images comply with privacy regulations (HIPAA, GDPR, etc.).
- **Model Limitations**: AI predictions should be used as a supplementary tool, not as a replacement for professional medical judgment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
