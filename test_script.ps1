# PowerShell script to test Heart Disease Prediction API and Database

# Define the JSON body for the prediction request
$jsonBody = @{
    Age = 50
    Sex = "M"
    ChestPainType = "ATA"
    RestingBP = 120
    Cholesterol = 200
    FastingBS = 0
    RestingECG = "Normal"
    MaxHR = 150
    ExerciseAngina = "N"
    Oldpeak = 1.0
    ST_Slope = "Up"
} | ConvertTo-Json

# Function to send POST request and parse response
function Test-PredictionAPI {
    try {
        Write-Host "Sending POST request to /api/predict..."
        $response = Invoke-WebRequest -Uri "http://127.0.0.1:5000/api/predict" -Method POST -ContentType "application/json" -Body $jsonBody
        $data = $response.Content | ConvertFrom-Json

        Write-Host "API Response:"
        Write-Host "Prediction ID: $($data.id)"
        Write-Host "Prediction Text: $($data.prediction_text)"
        Write-Host "Probability: $($data.probability)"
        Write-Host "Confidence: $($data.confidence)"
        Write-Host "Report URL: $($data.report_url)"
        Write-Host ""
    } catch {
        Write-Host "Error: Failed to send POST request. $($_.Exception.Message)" -ForegroundColor Red
    }
}

# Function to query the latest prediction from SQLite database
function Get-LatestPrediction {
    try {
        Write-Host "Querying SQLite database for latest prediction..."
        $pythonScript = @"
import sqlite3
import sys
try:
    conn = sqlite3.connect('backend/database.db')
    cursor = conn.cursor()
    cursor.execute('SELECT * FROM predictions ORDER BY id DESC LIMIT 1')
    row = cursor.fetchone()
    if row:
        print(f'Latest Prediction: ID={row[0]}, Timestamp={row[1]}, Data={row[2]}, Prediction={row[3]}, Probability={row[4]}, Text={row[5]}')
    else:
        print('No predictions found in database.')
    conn.close()
except Exception as e:
    print(f'Error querying database: {e}')
    sys.exit(1)
"@
        $result = python -c $pythonScript
        if ($LASTEXITCODE -eq 0) {
            Write-Host "Database Query Result:"
            Write-Host $result
        } else {
            Write-Host "Error: Failed to query database." -ForegroundColor Red
        }
    } catch {
        Write-Host "Error: Failed to execute database query. $($_.Exception.Message)" -ForegroundColor Red
    }
}

# Run the tests
Test-PredictionAPI
Get-LatestPrediction

Write-Host "Script execution completed."
