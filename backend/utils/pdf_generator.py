from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.units import inch
import os
from datetime import datetime

def generate_pdf_report(prediction_id, patient_data, prediction, probability, shap_values=None):
    """
    Generate a PDF report for the heart disease prediction
    """
    try:
        # Create reports directory if it doesn't exist
        os.makedirs('reports', exist_ok=True)

        filename = f'reports/report_{prediction_id}.pdf'
        doc = SimpleDocTemplate(filename, pagesize=letter)
        styles = getSampleStyleSheet()

        # Custom styles
        title_style = ParagraphStyle(
            'Title',
            parent=styles['Heading1'],
            fontSize=24,
            spaceAfter=30,
            alignment=1  # Center alignment
        )

        heading_style = ParagraphStyle(
            'Heading',
            parent=styles['Heading2'],
            fontSize=16,
            spaceAfter=20
        )

        normal_style = styles['Normal']

        # Build the PDF content
        content = []

        # Title
        content.append(Paragraph("Heart Disease Prediction Report", title_style))
        content.append(Spacer(1, 12))

        # Report Info
        content.append(Paragraph("Report Information", heading_style))
        report_info = [
            ["Report ID:", str(prediction_id)],
            ["Date Generated:", datetime.now().strftime("%Y-%m-%d %H:%M:%S")],
            ["Prediction:", "Heart Disease" if prediction == 1 else "Normal"],
            ["Risk Probability:", ".1f"],
            ["Confidence Level:", "High" if probability > 0.8 else "Medium" if probability > 0.6 else "Low"]
        ]

        report_table = Table(report_info, colWidths=[2*inch, 4*inch])
        report_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (0, -1), colors.lightgrey),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 12),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        content.append(report_table)
        content.append(Spacer(1, 20))

        # Patient Information
        content.append(Paragraph("Patient Information", heading_style))
        patient_info = [
            ["Age:", str(patient_data.get('Age', 'N/A'))],
            ["Sex:", patient_data.get('Sex', 'N/A')],
            ["Chest Pain Type:", patient_data.get('ChestPainType', 'N/A')],
            ["Resting Blood Pressure:", str(patient_data.get('RestingBP', 'N/A'))],
            ["Cholesterol:", str(patient_data.get('Cholesterol', 'N/A'))],
            ["Fasting Blood Sugar:", "Yes" if patient_data.get('FastingBS') == 1 else "No"],
            ["Resting ECG:", patient_data.get('RestingECG', 'N/A')],
            ["Max Heart Rate:", str(patient_data.get('MaxHR', 'N/A'))],
            ["Exercise Angina:", "Yes" if patient_data.get('ExerciseAngina') == 'Y' else "No"],
            ["Oldpeak:", str(patient_data.get('Oldpeak', 'N/A'))],
            ["ST Slope:", patient_data.get('ST_Slope', 'N/A')]
        ]

        patient_table = Table(patient_info, colWidths=[2.5*inch, 3.5*inch])
        patient_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (0, -1), colors.lightblue),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 12),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        content.append(patient_table)
        content.append(Spacer(1, 20))

        # Risk Assessment
        content.append(Paragraph("Risk Assessment", heading_style))

        risk_color = colors.red if prediction == 1 else colors.green
        risk_text = "HIGH RISK - Heart Disease Detected" if prediction == 1 else "LOW RISK - Normal Heart Function"

        risk_assessment = Paragraph(
            ".1f",
            ParagraphStyle('Risk', parent=normal_style, fontSize=14, textColor=risk_color)
        )
        content.append(risk_assessment)
        content.append(Spacer(1, 12))

        # Recommendations
        content.append(Paragraph("Recommendations", heading_style))

        if prediction == 1:
            recommendations = [
                "• Consult a cardiologist immediately for further evaluation",
                "• Schedule diagnostic tests (ECG, echocardiogram, stress test)",
                "• Monitor blood pressure and cholesterol levels regularly",
                "• Maintain a heart-healthy lifestyle with proper diet and exercise",
                "• Avoid smoking and limit alcohol consumption"
            ]
        else:
            recommendations = [
                "• Continue regular health check-ups",
                "• Maintain a healthy lifestyle with balanced diet and exercise",
                "• Monitor blood pressure and cholesterol levels",
                "• Stay physically active and manage stress levels"
            ]

        for rec in recommendations:
            content.append(Paragraph(rec, normal_style))
            content.append(Spacer(1, 6))

        content.append(Spacer(1, 20))

        # Feature Importance (if available)
        if shap_values and 'feature_importance' in shap_values:
            content.append(Paragraph("Key Risk Factors", heading_style))

            importance_data = []
            for feature, value in list(shap_values['feature_importance'].items())[:5]:
                importance_data.append([
                    feature,
                    ".3f"
                ])

            if importance_data:
                importance_table = Table(importance_data, colWidths=[3*inch, 2*inch])
                importance_table.setStyle(TableStyle([
                    ('BACKGROUND', (0, 0), (-1, 0), colors.lightgrey),
                    ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
                    ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                    ('FONTNAME', (0, 0), (-1, -1), 'Helvetica'),
                    ('FONTSIZE', (0, 0), (-1, -1), 12),
                    ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
                    ('GRID', (0, 0), (-1, -1), 1, colors.black)
                ]))
                content.append(importance_table)
                content.append(Spacer(1, 12))

                content.append(Paragraph(
                    "Note: Higher absolute values indicate greater influence on the prediction.",
                    ParagraphStyle('Note', parent=normal_style, fontSize=10, textColor=colors.grey)
                ))

        # Disclaimer
        content.append(Spacer(1, 30))
        content.append(Paragraph("Medical Disclaimer", heading_style))
        disclaimer = """
        This report is generated by an AI-powered system and should not replace professional medical advice,
        diagnosis, or treatment. The predictions are based on machine learning algorithms trained on historical
        data and may not account for all individual factors. Always consult with qualified healthcare
        professionals for medical concerns and decisions.
        """
        content.append(Paragraph(disclaimer, normal_style))

        # Build the PDF
        doc.build(content)

        return filename

    except Exception as e:
        print(f"PDF generation error: {e}")
        return None
