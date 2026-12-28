"use strict";


// ===============================
// Vehicle Database
// ===============================

const vehicles = [
  {
        route: "/496417",

        data: {
            ccrNumber: "496417",
            approvedDate: "21 March 2026",

            manufacturer: "RENAULT",

            vehicleName: "Renault Arkana E 1.3L ",
            vehicleDescription: "Hatchback FWD 5Doors",

            category: "	Passenger Car",
            modelYear: "2026",
            country: "REPUBLIC OF KOREA",

            productionMonth: "3",
            productionYear: "2026",

            vin: "VF1LLRMA*S*******",

            maxWeight: "1860 kg",
            curbWeight: "1345 kg",

            frontAxle: "1000 kg",
            rearAxle: "1058 kg",

            length: "4568 mm",
            width: "1802 mm",
            height: "1571 mm",

            wheelbase: "2720 mm",

            frontTrack: "1562 mm",
            rearTrack: "1584 mm",

            bodyType: "Monocoque",

            passengers: "5 (Including the Driver)",

            engineType: "Gasoline",
            cylinders: "4",
            displacement: "1332 cc",
            airIntake: "Turbo",

            enginePower: "115 kW at 5500 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Automatic",

            ecall: "Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Passenger Car",

            fuelEconomy: "17.5 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Any other information or local standards to be compiled: Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2025 MY-D3, when exporting to those countries."
        }
    },
  {
        route: "/574635",

        data: {
            ccrNumber: "574635",
            approvedDate: "26 March 2026",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA LAND CRUISER (70 SERIES) (GDJ76) ",
            vehicleDescription: "2.8L SUV 4WD 5Doors",

            category: "Multipurpose Vehicle",
            modelYear: "2026",
            country: "JAPAN",

            productionMonth: "3",
            productionYear: "2026",

            vin: "JTEER73J*T*******",

            maxWeight: "3060 kg",
            curbWeight: "2230 kg",

            frontAxle: "1480 kg",
            rearAxle: "2300 kg",

            length: "4985 mm",
            width: "1870 mm",
            height: "2165 mm",

            wheelbase: "2730 mm",

            frontTrack: "1555 mm",
            rearTrack: "1460 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (Including the Driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2755 cc",
            airIntake: "Turbo",

            enginePower: "150 kW at 3200 rpm",

            pollutantLimit: "Comply with Euro4",

            transmission: "Automatic",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "11.9 km/L",

            fuelRating: "Very Good",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2026MY-D5, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground.Length / Width / Height shown above are(is) longest / widest / highest one(s) and different in each optional feature.This certificate is not valid for Saudi Arabia market."
        }
    },
        {
        route: "/591899",

        data: {
            ccrNumber: "591899",
            approvedDate: "26 MAR 2026",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX (GUN226) ",
            vehicleDescription: "2.8L Pick-up 4WD 4Doors",

            category: "Truck",
            modelYear: "2027",
            country: "THAILAND",

            productionMonth: "5",
            productionYear: "2026",

            vin: "MR0HA8AV*V*******",

            maxWeight: "2950 kg",
            curbWeight: "2060 kg",

            frontAxle: "1420 kg",
            rearAxle: "1650 kg",

            length: "5320 mm",
            width: "1855 mm",
            height: "1865 mm",

            wheelbase: "3085 mm",

            frontTrack: "1540 mm",
            rearTrack: "1550 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (Including the Driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2755 cc",
            airIntake: "Turbo",

            enginePower: "150 kW at 3200 rpm",

            pollutantLimit: "Euro4",

            transmission: "Automatic",

            ecall: "Equipped",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "13.9 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Comply with the national regulations for countries mentioned in the Annex of the list of Technical Regulations for the above model year. The seating reference point of the lowest seat exceeds 700mm from the ground. This vehicle type complies with ECE13.Length / Width / Height shown above are(is) longest / widest / highest one(s) and different in each optional feature.Regulated eCall is:only United Arab Emirates.For UAE, LED head lamp (UN-ECE149) available."
        }
    },
  {
        route: "/551821",

        data: {
            ccrNumber: "551821",
            approvedDate: "30 JUL 2025",

            manufacturer: "Nissan Motor Co. Ltd",

            vehicleName: "NISSAN Navara",
            vehicleDescription: "D23 DC 2.5 LE Plus 4X4 MT(PICK UP)",

            category: "Truck",
            modelYear: "2025",
            country: "South Africa",

            productionMonth: "7",
            productionYear: "2025",

            vin: "ADNCAND2*Z***",

            maxWeight: "2750 kg",
            curbWeight: "1823 kg",

            frontAxle: "1320 kg",
            rearAxle: "1700 kg",

            length: "5340 mm",
            width: "1850 mm",
            height: "1815 mm",

            wheelbase: "3150 mm",

            frontTrack: "1570 mm",
            rearTrack: "1570 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (Including the Driver)",

            engineType: "Gasoline",
            cylinders: "4",
            displacement: "2488 cc",
            airIntake: "Regular",

            enginePower: "125 kW at 6000 rpm",

            pollutantLimit: "Comply with Euro4",

            transmission: "Manual",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "11.2 km/L",

            fuelRating: "Good",

            additionalInformation:
                "Any other information or local standards to be compiled: Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2025 MY-D5."
        }
    },
       {
        route: "/540640",

        data: {
            ccrNumber: "540640",
            approvedDate: "12 FEB 2026",

            manufacturer: "SUZUKI MOTOR CORPORATION",

            vehicleName: "SUZUKI Jimny",
            vehicleDescription: "GCC AT 1.5L SUV 4WD 5Doors",

            category: "Multipurpose Vehicle",
            modelYear: "2026",
            country: "INDIA",

            productionMonth: "2",
            productionYear: "2026",

            vin: "MA3JC7D2*T*******",

            maxWeight: "1545 kg",
            curbWeight: "1205 kg",

            frontAxle: "765 kg",
            rearAxle: "880 kg",

            length: "3985 mm",
            width: "1645 mm",
            height: "1720 mm",

            wheelbase: "2590 mm",

            frontTrack: "1395 mm",
            rearTrack: "1405 mm",

            bodyType: "Chassis Frame",

            passengers: "4 (Including the Driver)",

            engineType: "Gasoline",
            cylinders: "4",
            displacement: "1462 cc",
            airIntake: "Regular",

            enginePower: "75 kW at 6000 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Automatic",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "15.7 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2026 MY-D5, when exporting to those countries."
        }
    },
      {
        route: "/561091",

        data: {
            ccrNumber: "561091",
            approvedDate: "16 JAN 2026",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX",
            vehicleDescription: "(GUN122) 2.4L Pick-up RWD 4Doors",

            category: "Truck",
            modelYear: "2026",
            country: "THAILAND",

            productionMonth: "1",
            productionYear: "2026",

            vin: "MR0JB8CD*T*******",

            maxWeight: "2810 kg",
            curbWeight: "1815 kg",

            frontAxle: "1200 kg",
            rearAxle: "1750 kg",

            length: "5330 mm",
            width: "1800 mm",
            height: "1700 mm",

            wheelbase: "3085 mm",

            frontTrack: "1510 mm",
            rearTrack: "1510 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (Including the Driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2393 cc",
            airIntake: "Turbo",

            enginePower: "110 kW at 3400 rpm",

            pollutantLimit: "Comply with Euro4",

            transmission: "Manual",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "16.3 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2026MY-D5, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground.Length / Width / Height shown above are(is) longest / widest / highest one(s) and different in each optional feature. This vehicle type complies with ECE13.This certificate is not valid for Saudi Arabia market.For UAE, LED head lamp (UN-ECE149) available."
        }
    },
     {
        route: "/493306",

        data: {
            ccrNumber: "493306",
            approvedDate: "23 FEB 2024",

            manufacturer: "SUZUKI MOTOR CORPORATION",

            vehicleName: "SUZUKI FRONX",
            vehicleDescription: "GCC AT 1.5L Hatchback FWD 5Doors",

            category: "Passenger Car",
            modelYear: "2025",
            country: "INDIA",

            productionMonth: "4",
            productionYear: "2024",

            vin: "MBHKWDA3*S*******",

            maxWeight: "1480 kg",
            curbWeight: "1060 kg",

            frontAxle: "825 kg",
            rearAxle: "780 kg",

            length: "3995 mm",
            width: "1765 mm",
            height: "1550 mm",

            wheelbase: "2520 mm",

            frontTrack: "1520 mm",
            rearTrack: "1530 mm",

            bodyType: "Monocoque",

            passengers: "5 (including the driver)",

            engineType: "Gasoline",
            cylinders: "4",
            displacement: "1462 cc",
            airIntake: "Regular",

            enginePower: "76 kW at 6000 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Automatic",

            ecall: "Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Passenger Car",

            fuelEconomy: "21.1 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2025 MY-D3, when exporting to those countries.The eCall system is only equipped with vehicles for UAE.This Type is equipped with Front-side airbag and curtain airbag."
        }
    },
     {
        route: "/509189",

        data: {
            ccrNumber: "509189",
            approvedDate: "27 November 2025",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX",
            vehicleDescription: "(GUN3I) 2.4L Pick-up 4WD 4 Doors",

            category: "Light Truck",
            modelYear: "2025",
            country: "SOUTH AFRICA",

            productionMonth: "11",
            productionYear: "2025",

            vin: "AHTKB8CD*0*******",

            maxWeight: "2810 kg",
            curbWeight: "1800 kg",

            frontAxle: "1200 kg",
            rearAxle: "1750 kg",

            length: "5330 mm",
            width: "1800 mm",
            height: "1700 mm",

            wheelbase: "3085 mm",

            frontTrack: "1510 mm",
            rearTrack: "1510 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (including the driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2393 cc",
            airIntake: "Turbo",

            enginePower: "110 kW at 3400 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Automatic",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "15.9 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2025MY-D3, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground. This vehicle type complies with ECE13. This vehicle is only for Saudi Arabia, Kuwait and Qatar market."
        }
    },

    {
        route: "/509192",

        data: {
            ccrNumber: "509192",
            approvedDate: "01 January 2026",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX",
            vehicleDescription: "(GUN122) 2.4L Pick-up 4WD 4 Doors",

            category: "Light Truck",
            modelYear: "2026",
            country: "THAILAND",

            productionMonth: "1",
            productionYear: "2026",

            vin: "MR0BB8CDXT4134819",

            maxWeight: "2810 kg",
            curbWeight: "1800 kg",

            frontAxle: "1200 kg",
            rearAxle: "1750 kg",

            length: "5330 mm",
            width: "1800 mm",
            height: "1700 mm",

            wheelbase: "3085 mm",

            frontTrack: "1510 mm",
            rearTrack: "1510 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (including the driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2393 cc",
            airIntake: "Turbo",

            enginePower: "110 kW at 3400 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Automatic",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "15.9 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2026MY-D3, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground. This vehicle type complies with ECE13. This vehicle is only for Saudi Arabia, Kuwait and Qatar market."
        }
    },
    {
        route: "/5091922",

        data: {
            ccrNumber: "509192",
            approvedDate: "01 January 2026",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX",
            vehicleDescription: "(GUN122) 2.4L Pick-up 4WD 4 Doors",

            category: "Light Truck",
            modelYear: "2026",
            country: "THAILAND",

            productionMonth: "1",
            productionYear: "2026",

            vin: "MR0BB8CD3T4134824",

            maxWeight: "2810 kg",
            curbWeight: "1800 kg",

            frontAxle: "1200 kg",
            rearAxle: "1750 kg",

            length: "5330 mm",
            width: "1800 mm",
            height: "1700 mm",

            wheelbase: "3085 mm",

            frontTrack: "1510 mm",
            rearTrack: "1510 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (including the driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2393 cc",
            airIntake: "Turbo",

            enginePower: "110 kW at 3400 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Automatic",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "15.9 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2026MY-D3, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground. This vehicle type complies with ECE13. This vehicle is only for Saudi Arabia, Kuwait and Qatar market."
        }
    },
    {
        route: "/509145",

        data: {
            ccrNumber: "509145",
            approvedDate: "27 August 2025",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX",
            vehicleDescription: "(GUN122) 2.4L Pick-up 4WD 4 Doors",

            category: "Light Truck",
            modelYear: "2025",
            country: "THAILAND",

            productionMonth: "8",
            productionYear: "2025",

            vin: "MR0BB8CD9S6504502",

            maxWeight: "2810 kg",
            curbWeight: "1800 kg",

            frontAxle: "1200 kg",
            rearAxle: "1750 kg",

            length: "5330 mm",
            width: "1800 mm",
            height: "1700 mm",

            wheelbase: "3085 mm",

            frontTrack: "1510 mm",
            rearTrack: "1510 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (including the driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2393 cc",
            airIntake: "Turbo",

            enginePower: "110 kW at 3400 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Automatic",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "15.9 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2025MY-D3, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground. This vehicle type complies with ECE13. This vehicle is only for Saudi Arabia, Kuwait and Qatar market."
        }
    },
    {
    route: "/509225",

    data: {
        ccrNumber: "509225",
        approvedDate: "20 December 2025",

        manufacturer: "ISUZU MOTORS LIMITED",

        vehicleName: "ISUZU D-MAX",
        vehicleDescription: "Crew Cab 3.0L Turbo Diesel 4×4 Automatic 4 Doors",

        category: "Light Truck",
        modelYear: "2026",
        country: "THAILAND",

        productionMonth: "12",
        productionYear: "2025",

        vin: "MPATFS40*T*******",

        maxWeight: "2830 kg",
        curbWeight: "2044 kg",

        frontAxle: "1450 kg",
        rearAxle: "1910 kg",

        length: "5280 mm",
        width: "1870 mm",
        height: "1790 mm",

        wheelbase: "3125 mm",

        frontTrack: "1570 mm",
        rearTrack: "1570 mm",

        bodyType: "Ladder Frame",

        passengers: "5 (including the driver)",

        engineType: "Diesel",
        cylinders: "4",
        displacement: "2999 cc",
        airIntake: "Turbo",

        enginePower: "140 kW at 3600 rpm",

        pollutantLimit: "Comply with Euro 4 (GCC Specification)",

        transmission: "Automatic",

        ecall: "Not Provided",

        serviceBrakes: "Hydraulic",

        emergencyBrakes:
            "Combined with the service brake",

        vehicleClass: "Light Truck",

        fuelEconomy: "12.5 km/L",

        fuelRating: "Very Good",

        additionalInformation:
            "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2026MY-D3, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground. This vehicle type complies with ECE13. This vehicle is only for Saudi Arabia, Kuwait and Qatar market."
    }
},


    {
        route: "/kia",

        data: {
            ccrNumber: "782341",
            approvedDate: "15 February 2026",

            manufacturer: "KIA Corporation",

            vehicleName: "KIA SPORTAGE",
            vehicleDescription: "(NQ5) 2.0L SUV AWD 5 Doors",

            category: "SUV",
            modelYear: "2026",
            country: "SOUTH KOREA",

            productionMonth: "3",
            productionYear: "2026",

            vin: "KNAPM81A6T7001234",

            maxWeight: "2200 kg",
            curbWeight: "1650 kg",

            frontAxle: "1100 kg",
            rearAxle: "1200 kg",

            length: "4660 mm",
            width: "1865 mm",
            height: "1660 mm",

            wheelbase: "2755 mm",

            frontTrack: "1615 mm",
            rearTrack: "1622 mm",

            bodyType: "Monocoque Body",

            passengers: "5 (including driver)",

            engineType: "Petrol",
            cylinders: "4",
            displacement: "1999 cc",
            airIntake: "Natural",

            enginePower: "115 kW at 6200 rpm",

            pollutantLimit: "Comply with Euro6",

            transmission: "Automatic",

            ecall: "Provided",

            serviceBrakes: "Hydraulic Disc",

            emergencyBrakes:
                "Electronic Parking Brake",

            vehicleClass: "Passenger Vehicle",

            fuelEconomy: "14.5 km/L",

            fuelRating: "Very Good",

            additionalInformation:
                "This vehicle complies with applicable Gulf technical regulations and safety standards."
        }
    },
      {
        route: "/561115",

        data: {
            ccrNumber: "561115",
            approvedDate: "	16 AUG 2026",

            manufacturer: "	Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX (GUN125)",
            vehicleDescription: "2.4L Pick-up 4WD 4Doors",

            category: "Truck",
            modelYear: "2026",
            country: "THAILAND",

            productionMonth: "3",
            productionYear: "2026",

            vin: "MR0DB9CD*T*******",

            maxWeight: "2910 kg",
            curbWeight: "1990 kg",

            frontAxle: "1400 kg",
            rearAxle: "1650 kg",

            length: "5325 mm",
            width: "1815 mm",
            height: "1815 mm",

            wheelbase: "3085 mm",

            frontTrack: "1500 mm",
            rearTrack: "1510 mm",

            bodyType: "Chassis Frame",

            passengers: "6 (Including the Driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2393 cc",
            airIntake: "Turbo",

            enginePower: "110 kW at 3400 rpm",

            pollutantLimit: "Comply with Euro4",

            transmission: "Manual",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "15.5 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2026MY-D5, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground.Length / Width / Height shown above are(is) longest / widest / highest one(s) and different in each optional feature. This vehicle type complies with ECE13.This certificate is not valid for Saudi Arabia market.For UAE, LED head lamp (UN-ECE149) available."
        }
    },
     {
        route: "/508921",

        data: {
            ccrNumber: "508921",
            approvedDate: "25 JULY 2025",

            manufacturer: "Toyota Motor Corporation",

            vehicleName: "TOYOTA HILUX",
            vehicleDescription: "(GUN122) 2.4L Pick-up RWD 4Doors",

            category: "Truck",
            modelYear: "2025",
            country: "THAILAND",

            productionMonth: "7",
            productionYear: "2025",

            vin: "MR0CB9CD*S*******",

            maxWeight: "2810 kg",
            curbWeight: "1800 kg",

            frontAxle: "1200 kg",
            rearAxle: "1750 kg",

            length: "5330 mm",
            width: "1800 mm",
            height: "1700 mm",

            wheelbase: "3085 mm",

            frontTrack: "1510 mm",
            rearTrack: "1510 mm",

            bodyType: "Chassis Frame",

            passengers: "5 (Including the driver)",

            engineType: "Diesel",
            cylinders: "4",
            displacement: "2393 cc",
            airIntake: "Turbo",

            enginePower: "110 kW at 3400 rpm",

            pollutantLimit: "Comply with Euro5",

            transmission: "Manual",

            ecall: "Not Provided",

            serviceBrakes: "Hydraulic",

            emergencyBrakes:
                "Combined with the service brake",

            vehicleClass: "Light Truck",

            fuelEconomy: "15.9 km/L",

            fuelRating: "Excellent",

            additionalInformation:
                "Also comply with the National regulations for member countries mentioned in the Annex of the list of Technical Regulations for MV 2025MY-D3, when exporting to those countries. The seating reference point of the lowest seat exceeds 700mm from the ground. This vehicle type complies with ECE13. This vehicle is only for Saudi Arabia, Kuwait and Qatar market."
        }
    }

];


// ===============================
// Read Hash Route
// ===============================

function getCurrentRoute() {

    let route = window.location.hash;

    // "#/toyota" becomes "/toyota"
    route = route.replace(/^#/, "").trim();

    // Default route
    if (!route) {
        route = "/toyota";
    }

    // Support "#toyota"
    if (!route.startsWith("/")) {
        route = "/" + route;
    }

    // Remove trailing slash
    route = route.replace(/\/+$/, "");

    return route.toLowerCase();

}


// ===============================
// Find Vehicle
// ===============================

function getVehicleFromRoute() {

    const currentRoute = getCurrentRoute();

    return vehicles.find(function (vehicle) {

        return vehicle.route.toLowerCase() === currentRoute;

    });

}


// ===============================
// Clear Vehicle Fields
// ===============================

function clearVehicleData() {

    const keys = Object.keys(vehicles[0].data);

    keys.forEach(function (key) {

        const element = document.getElementById(key);

        if (element) {
            element.textContent = "";
        }

    });

}


// ===============================
// Load Vehicle Data
// ===============================

function loadVehicleData(vehicle) {

    clearVehicleData();

    const data = vehicle.data;

    Object.keys(data).forEach(function (key) {

        const element = document.getElementById(key);

        if (element) {

            element.textContent = data[key];

        } else {

            console.warn(
                "Missing HTML element:",
                key
            );

        }

    });

    document.title =
        data.vehicleName + " - Vehicle Conformity";

}


// ===============================
// Render Vehicle
// ===============================

function renderVehicle() {

    const route = getCurrentRoute();

    const vehicle = getVehicleFromRoute();

    console.log("JavaScript is working");
    console.log("Current route:", route);

    if (!vehicle) {

        clearVehicleData();

        const vehicleName =
            document.getElementById("vehicleName");

        const vehicleDescription =
            document.getElementById("vehicleDescription");

        if (vehicleName) {
            vehicleName.textContent = "VEHICLE NOT FOUND";
        }

        if (vehicleDescription) {
            vehicleDescription.textContent =
                "No vehicle is configured for " + route;
        }

        document.title = "Vehicle Not Found";

        return;

    }

    loadVehicleData(vehicle);

}


// ===============================
// Mobile Menu
// ===============================

function setupMobileMenu() {

    const menuButton =
        document.querySelector(".mobile-menu-button");

    const mobileMenu =
        document.getElementById("mobileMenu");

    if (!menuButton || !mobileMenu) {
        return;
    }

    menuButton.addEventListener("click", function () {

        const isOpen =
            mobileMenu.classList.toggle("open");

        menuButton.classList.toggle(
            "open",
            isOpen
        );

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    const menuLinks =
        mobileMenu.querySelectorAll("a");

    menuLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mobileMenu.classList.remove("open");

            menuButton.classList.remove("open");

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


// ===============================
// Start
// ===============================

document.addEventListener("DOMContentLoaded", function () {

    setupMobileMenu();

    renderVehicle();

});


// ===============================
// Change Vehicle Without Reloading
// ===============================

window.addEventListener("hashchange", function () {

    renderVehicle();

});
