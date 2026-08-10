// =====================================================
// API
// =====================================================

const API_URL =
    "https://fedskillstest.coalitiontechnologies.workers.dev";


// =====================================================
// GLOBAL VARIABLES
// =====================================================

let bloodPressureChart = null;


// =====================================================
// APPLICATION START
// =====================================================

async function init() {

    try {

        const patients =
            await fetchPatients();


        renderPatientsList(
            patients
        );


        const jessica =
            patients.find(
                patient =>
                    patient.name === "Jessica Taylor"
            );


        if (!jessica) {

            throw new Error(
                "Jessica Taylor was not found in the API response."
            );

        }


        renderPatient(
            jessica
        );


        renderVitals(
            jessica
        );


        renderBloodPressureChart(
            jessica
        );


        renderDiagnosticList(
            jessica
        );


        renderLabResults(
            jessica
        );


    } catch (error) {

        console.error(
            "Dashboard error:",
            error
        );


        showError(
            error.message
        );

    }

}


// =====================================================
// FETCH PATIENTS
// =====================================================

async function fetchPatients() {

    const response =
        await fetch(
            API_URL,
            {
                method: "GET",

                headers: {

                    Authorization:
                        "Basic " +
                        btoa(
                            "coalition:skills-test"
                        )

                }

            }
        );


    if (!response.ok) {

        throw new Error(
            `API request failed with status ${response.status}.`
        );

    }


    const data =
        await response.json();


    return data;

}


// =====================================================
// PATIENT SIDEBAR
// =====================================================

function renderPatientsList(
    patients
) {

    const container =
        document.getElementById(
            "patientsList"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    patients.forEach(
        patient => {


            const patientElement =
                document.createElement(
                    "div"
                );


            patientElement.className =
                "patient";


            if (
                patient.name ===
                "Jessica Taylor"
            ) {

                patientElement.classList.add(
                    "active"
                );

            }


            const initials =
                getInitials(
                    patient.name
                );


            const imageHTML =
                patient.profile_picture
                    ?
                    `
                        <img
                            src="${patient.profile_picture}"
                            alt=""
                        >
                    `
                    :
                    initials;


            patientElement.innerHTML = `

                <div class="patient-avatar">

                    ${imageHTML}

                </div>


                <div class="patient-name">

                    <strong>
                        ${patient.name || "--"}
                    </strong>

                    <span>
                        ${patient.gender || "--"},
                        ${patient.age || "--"}
                    </span>

                </div>


                <span class="more">
                    ⋮
                </span>

            `;


            container.appendChild(
                patientElement
            );

        }
    );

}


// =====================================================
// INITIALS
// =====================================================

function getInitials(
    name
) {

    if (!name) {

        return "JT";

    }


    return name
        .split(" ")
        .map(
            word =>
                word.charAt(0)
        )
        .join("")
        .substring(0, 2)
        .toUpperCase();

}


// =====================================================
// PATIENT PROFILE
// =====================================================

function renderPatient(
    patient
) {


    // Name

    const patientName =
        document.getElementById(
            "patientName"
        );


    if (patientName) {

        patientName.textContent =
            patient.name || "--";

    }


    // Gender and age

    const genderAge =
        document.getElementById(
            "patientGenderAge"
        );


    if (genderAge) {

        genderAge.textContent =
            `${patient.gender || "--"}, ${
                patient.age || "--"
            } years`;

    }


    // Date of birth

    const dateOfBirth =
        document.getElementById(
            "dateOfBirth"
        );


    if (dateOfBirth) {

        dateOfBirth.textContent =
            patient.date_of_birth || "--";

    }


    // Gender

    const gender =
        document.getElementById(
            "gender"
        );


    if (gender) {

        gender.textContent =
            patient.gender || "--";

    }


    // Phone

    const phoneNumber =
        document.getElementById(
            "phoneNumber"
        );


    if (phoneNumber) {

        phoneNumber.textContent =
            patient.phone_number || "--";

    }


    // Emergency contact

    const emergencyContact =
        document.getElementById(
            "emergencyContact"
        );


    if (emergencyContact) {

        emergencyContact.textContent =
            patient.emergency_contact || "--";

    }


    // Insurance

    const insuranceProvider =
        document.getElementById(
            "insuranceProvider"
        );


    if (insuranceProvider) {

        insuranceProvider.textContent =
            patient.insurance_type || "--";

    }


    // Profile image

    const image =
        document.getElementById(
            "patientImage"
        );


    const initials =
        document.getElementById(
            "patientInitials"
        );


    if (
        patient.profile_picture &&
        image
    ) {

        image.src =
            patient.profile_picture;

        image.style.display =
            "block";


        if (initials) {

            initials.style.display =
                "none";

        }

    } else {

        if (image) {

            image.style.display =
                "none";

        }


        if (initials) {

            initials.textContent =
                getInitials(
                    patient.name
                );

            initials.style.display =
                "flex";

        }

    }

}


// =====================================================
// SORT DIAGNOSIS HISTORY
// =====================================================

function getSortedHistory(
    patient
) {

    if (
        !patient.diagnosis_history ||
        !Array.isArray(
            patient.diagnosis_history
        )
    ) {

        return [];

    }


    return [
        ...patient.diagnosis_history
    ].sort(
        (a, b) => {

            const dateA =
                new Date(
                    `${a.month} 1, ${a.year}`
                );


            const dateB =
                new Date(
                    `${b.month} 1, ${b.year}`
                );


            return dateA - dateB;

        }
    );

}


// =====================================================
// GET LATEST RECORD
// =====================================================

function getLatestRecord(
    patient
) {

    const history =
        getSortedHistory(
            patient
        );


    if (!history.length) {

        return null;

    }


    return history[
        history.length - 1
    ];

}


// =====================================================
// VITALS
// =====================================================

function renderVitals(
    patient
) {

    const latest =
        getLatestRecord(
            patient
        );


    if (!latest) {

        return;

    }


    // Respiratory Rate

    if (
        latest.respiratory_rate
    ) {

        const value =
            document.getElementById(
                "respiratoryRate"
            );


        const status =
            document.getElementById(
                "respiratoryStatus"
            );


        if (value) {

            value.textContent =
                latest
                    .respiratory_rate
                    .value ?? "--";

        }


        if (status) {

            status.textContent =
                latest
                    .respiratory_rate
                    .levels ||
                "Normal";

        }

    }


    // Temperature

    if (
        latest.temperature
    ) {

        const value =
            document.getElementById(
                "temperature"
            );


        const status =
            document.getElementById(
                "temperatureStatus"
            );


        if (value) {

            value.textContent =
                latest
                    .temperature
                    .value ?? "--";

        }


        if (status) {

            status.textContent =
                latest
                    .temperature
                    .levels ||
                "Normal";

        }

    }


    // Heart rate

    if (
        latest.heart_rate
    ) {

        const value =
            document.getElementById(
                "heartRate"
            );


        const status =
            document.getElementById(
                "heartRateStatus"
            );


        if (value) {

            value.textContent =
                latest
                    .heart_rate
                    .value ?? "--";

        }


        if (status) {

            status.textContent =
                latest
                    .heart_rate
                    .levels ||
                "Normal";

        }

    }

}


// =====================================================
// BLOOD PRESSURE CHART
// =====================================================

function renderBloodPressureChart(
    patient
) {

    const history =
        getSortedHistory(
            patient
        );


    if (!history.length) {

        return;

    }


    /*
        The API history is sorted first.
        Then the latest six months are selected.
    */

    const lastSixMonths =
        history.slice(-6);


    const labels = [];

    const systolicValues = [];

    const diastolicValues = [];


    lastSixMonths.forEach(
        record => {

            labels.push(
                `${record.month.substring(0, 3)} ${record.year}`
            );


            systolicValues.push(
                record
                    .blood_pressure
                    ?.systolic
                    ?.value ?? null
            );


            diastolicValues.push(
                record
                    .blood_pressure
                    ?.diastolic
                    ?.value ?? null
            );

        }
    );


    // Latest values

    const latest =
        lastSixMonths[
            lastSixMonths.length - 1
        ];


    if (
        latest &&
        latest.blood_pressure
    ) {


        const systolic =
            document.getElementById(
                "systolicCurrent"
            );


        const diastolic =
            document.getElementById(
                "diastolicCurrent"
            );


        if (systolic) {

            systolic.textContent =
                latest
                    .blood_pressure
                    ?.systolic
                    ?.value ?? "--";

        }


        if (diastolic) {

            diastolic.textContent =
                latest
                    .blood_pressure
                    ?.diastolic
                    ?.value ?? "--";

        }

    }


    const canvas =
        document.getElementById(
            "bloodPressureChart"
        );


    if (!canvas) {

        return;

    }


    if (bloodPressureChart) {

        bloodPressureChart.destroy();

    }


    bloodPressureChart =
        new Chart(
            canvas,
            {

                type: "line",


                data: {

                    labels: labels,


                    datasets: [

                        {
                            label:
                                "Systolic",

                            data:
                                systolicValues,

                            borderColor:
                                "#E66AA0",

                            borderWidth:
                                2,

                            backgroundColor:
                                "transparent",

                            tension:
                                0.35,

                            pointRadius:
                                3,

                            pointHoverRadius:
                                5,

                            pointBackgroundColor:
                                "#ffffff",

                            pointBorderColor:
                                "#E66AA0",

                            pointBorderWidth:
                                2,

                            fill:
                                false

                        },


                        {
                            label:
                                "Diastolic",

                            data:
                                diastolicValues,

                            borderColor:
                                "#7656D6",

                            borderWidth:
                                2,

                            backgroundColor:
                                "transparent",

                            tension:
                                0.35,

                            pointRadius:
                                3,

                            pointHoverRadius:
                                5,

                            pointBackgroundColor:
                                "#ffffff",

                            pointBorderColor:
                                "#7656D6",

                            pointBorderWidth:
                                2,

                            fill:
                                false

                        }

                    ]

                },


                options: {

                    responsive:
                        true,

                    maintainAspectRatio:
                        false,


                    interaction: {

                        mode:
                            "index",

                        intersect:
                            false

                    },


                    plugins: {


                        legend: {

                            display:
                                true,

                            position:
                                "top",

                            align:
                                "center",


                            labels: {

                                boxWidth:
                                    45,

                                boxHeight:
                                    8,

                                padding:
                                    7,

                                font: {

                                    size:
                                        10

                                }

                            }

                        },


                        tooltip: {

                            enabled:
                                true

                        }

                    },


                    scales: {


                        x: {

                            grid: {

                                display:
                                    false

                            },


                            ticks: {

                                color:
                                    "#6d6d6d",

                                font: {

                                    size:
                                        9

                                },

                                maxRotation:
                                    0,

                                minRotation:
                                    0

                            }

                        },


                        y: {

                            min:
                                60,

                            max:
                                180,


                            ticks: {

                                stepSize:
                                    20,

                                color:
                                    "#6d6d6d",

                                font: {

                                    size:
                                        9

                                }

                            },


                            grid: {

                                color:
                                    "#e6e6e6"

                            }

                        }

                    }

                }

            }
        );

}


// =====================================================
// DIAGNOSTIC LIST
// =====================================================

function renderDiagnosticList(
    patient
) {

    const container =
        document.getElementById(
            "diagnosticList"
        );


    if (!container) {

        return;

    }


    const diagnostics =
        patient.diagnostic_list ||
        patient.diagnostics ||
        [];


    container.innerHTML = "";


    if (!diagnostics.length) {

        container.innerHTML = `

            <tr>

                <td colspan="3">
                    No diagnostic information available.
                </td>

            </tr>

        `;

        return;

    }


    diagnostics.forEach(
        diagnosis => {


            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    ${diagnosis.name || "--"}
                </td>


                <td>
                    ${diagnosis.description || "--"}
                </td>


                <td>

                    <span class="status">
                        ${diagnosis.status || "--"}
                    </span>

                </td>

            `;


            container.appendChild(
                row
            );

        }
    );

}


// =====================================================
// LAB RESULTS
// =====================================================

function renderLabResults(
    patient
) {

    const container =
        document.getElementById(
            "labResults"
        );


    if (!container) {

        return;

    }


    const results =
        patient.lab_results ||
        [];


    container.innerHTML = "";


    if (!results.length) {

        container.innerHTML = `

            <p class="empty-message">
                No lab results available.
            </p>

        `;

        return;

    }


    results.forEach(
        result => {


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "lab-result";


            const name =
                typeof result === "string"
                    ?
                    result
                    :
                    result.name ||
                    "Lab Result";


            item.innerHTML = `

                <span>
                    ${name}
                </span>


                <span class="lab-arrow">
                    ↓
                </span>

            `;


            container.appendChild(
                item
            );

        }
    );

}


// =====================================================
// ERROR SCREEN
// =====================================================

function showError(
    message
) {

    const app =
        document.getElementById(
            "app"
        );


    if (!app) {

        return;

    }


    app.innerHTML = `

        <div class="error-screen">

            <h2>
                Unable to load patient data
            </h2>


            <p>
                ${message}
            </p>


            <button
                onclick="location.reload()"
            >
                Try Again
            </button>

        </div>

    `;

}


// =====================================================
// START
// =====================================================

init();