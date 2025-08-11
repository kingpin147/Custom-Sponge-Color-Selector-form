import wixData from 'wix-data';
let totalQuantity = 0;
let fname = "";
let lname = "";
let email = "";
let phone = "";
// Initialize all color variables
let pink = 0;
let dijon = 0;
let white = 0;
let burntOrange = 0;
let grey = 0;
let yellow = 0;
let peach = 0;
let orange = 0;
let burgundy = 0;
let green = 0;
let armyGreen = 0;
let neonGreen = 0;
let black = 0;
let violet = 0;
let yellowGold = 0;
let red = 0;
let lemon = 0;
let coffee = 0;
let magenta = 0;
let navyBlue = 0;
let royalBlue = 0;
let blue = 0;
let skyBlue = 0;
let purple = 0;
$w.onReady(function () {
    updateTotal();
    // ===== PINK =====
    $w("#pinkSlider").disable();
    $w("#pinkText").text = "";
    $w("#pinkCheck").onChange(() => {
        if ($w("#pinkCheck").checked) {
            $w("#pinkSlider").enable();
            $w("#pinkText").text = $w("#pinkSlider").value.toString();
            pink = Number($w("#pinkSlider").value);
            updateTotal();
        } else {
            $w("#pinkSlider").disable();
            $w("#pinkText").text = "";
        }
    });
    $w("#pinkSlider").onChange(() => {
        if ($w("#pinkCheck").checked) {
            $w("#pinkText").text = $w("#pinkSlider").value.toString();
            pink = Number($w("#pinkSlider").value);
            updateTotal();
        }
    });

    // ===== DIJON =====
    $w("#dijonSlider").disable();
    $w("#dijonText").text = "";
    $w("#dijonCheck").onChange(() => {
        if ($w("#dijonCheck").checked) {
            $w("#dijonSlider").enable();
            $w("#dijonText").text = $w("#dijonSlider").value.toString();
            dijon = Number($w("#dijonSlider").value);
            updateTotal();
        } else {
            $w("#dijonSlider").disable();
            $w("#dijonText").text = "";
        }
    });
    $w("#dijonSlider").onChange(() => {
        if ($w("#dijonCheck").checked) {
            $w("#dijonText").text = $w("#dijonSlider").value.toString();
            dijon = Number($w("#dijonSlider").value);
            updateTotal();
        }
    });

    // ===== WHITE =====
    $w("#whiteSlider").disable();
    $w("#whiteText").text = "";
    $w("#whiteCheck").onChange(() => {
        if ($w("#whiteCheck").checked) {
            $w("#whiteSlider").enable();
            $w("#whiteText").text = $w("#whiteSlider").value.toString();
            white = Number($w("#whiteSlider").value);
            updateTotal();
        } else {
            $w("#whiteSlider").disable();
            $w("#whiteText").text = "";
        }
    });
    $w("#whiteSlider").onChange(() => {
        if ($w("#whiteCheck").checked) {
            $w("#whiteText").text = $w("#whiteSlider").value.toString();
            white = Number($w("#whiteSlider").value);
            updateTotal();
        }
    });

    // ===== BURNT ORANGE ===== (uses camelCase: burntOrangeSlider)
    $w("#burntOrangeSlider").disable();
    $w("#burntOrangeText").text = "";
    $w("#burntOrangeCheck").onChange(() => {
        if ($w("#burntOrangeCheck").checked) {
            $w("#burntOrangeSlider").enable();
            $w("#burntOrangeText").text = $w("#burntOrangeSlider").value.toString();
            burntOrange = Number($w("#burntOrangeSlider").value);
            updateTotal();
        } else {
            $w("#burntOrangeSlider").disable();
            $w("#burntOrangeText").text = "";
        }
    });
    $w("#burntOrangeSlider").onChange(() => {
        if ($w("#burntOrangeCheck").checked) {
            $w("#burntOrangeText").text = $w("#burntOrangeSlider").value.toString();
            burntOrange = Number($w("#burntOrangeSlider").value);
            updateTotal();
        }
    });

    // ===== GREY =====
    $w("#greySlider").disable();
    $w("#greyText").text = "";
    $w("#greyCheck").onChange(() => {
        if ($w("#greyCheck").checked) {
            $w("#greySlider").enable();
            $w("#greyText").text = $w("#greySlider").value.toString();
            grey = Number($w("#greySlider").value);
            updateTotal();
        } else {
            $w("#greySlider").disable();
            $w("#greyText").text = "";
        }
    });
    $w("#greySlider").onChange(() => {
        if ($w("#greyCheck").checked) {
            $w("#greyText").text = $w("#greySlider").value.toString();
            grey = Number($w("#greySlider").value);
            updateTotal();
        }
    });

    // ===== YELLOW =====
    $w("#yellowSlider").disable();
    $w("#yellowText").text = "";
    $w("#yellowCheck").onChange(() => {
        if ($w("#yellowCheck").checked) {
            $w("#yellowSlider").enable();
            $w("#yellowText").text = $w("#yellowSlider").value.toString();
            yellow = Number($w("#yellowSlider").value);
            updateTotal();
        } else {
            $w("#yellowSlider").disable();
            $w("#yellowText").text = "";
        }
    });
    $w("#yellowSlider").onChange(() => {
        if ($w("#yellowCheck").checked) {
            $w("#yellowText").text = $w("#yellowSlider").value.toString();
            yellow = Number($w("#yellowSlider").value);
            updateTotal();
        }
    });

    // ===== PEACH =====
    $w("#peachSlider").disable();
    $w("#peachText").text = "";
    $w("#peachCheck").onChange(() => {
        if ($w("#peachCheck").checked) {
            $w("#peachSlider").enable();
            $w("#peachText").text = $w("#peachSlider").value.toString();
            peach = Number($w("#peachSlider").value);
            updateTotal();
        } else {
            $w("#peachSlider").disable();
            $w("#peachText").text = "";
        }
    });
    $w("#peachSlider").onChange(() => {
        if ($w("#peachCheck").checked) {
            $w("#peachText").text = $w("#peachSlider").value.toString();
            peach = Number($w("#peachSlider").value);
            updateTotal();
        }
    });

    // ===== ORANGE =====
    $w("#orangeSlider").disable();
    $w("#orangeText").text = "";
    $w("#orangeCheck").onChange(() => {
        if ($w("#orangeCheck").checked) {
            $w("#orangeSlider").enable();
            $w("#orangeText").text = $w("#orangeSlider").value.toString();
            orange = Number($w("#orangeSlider").value);
            updateTotal();
        } else {
            $w("#orangeSlider").disable();
            $w("#orangeText").text = "";
        }
    });
    $w("#orangeSlider").onChange(() => {
        if ($w("#orangeCheck").checked) {
            $w("#orangeText").text = $w("#orangeSlider").value.toString();
            orange = Number($w("#orangeSlider").value);
            updateTotal();
        }
    });

    // ===== BURGUNDY =====
    $w("#burgundySlider").disable();
    $w("#burgundyText").text = "";
    $w("#burgundyCheck").onChange(() => {
        if ($w("#burgundyCheck").checked) {
            $w("#burgundySlider").enable();
            $w("#burgundyText").text = $w("#burgundySlider").value.toString();
            burgundy = Number($w("#burgundySlider").value);
            updateTotal();
        } else {
            $w("#burgundySlider").disable();
            $w("#burgundyText").text = "";
        }
    });
    $w("#burgundySlider").onChange(() => {
        if ($w("#burgundyCheck").checked) {
            $w("#burgundyText").text = $w("#burgundySlider").value.toString();
            burgundy = Number($w("#burgundySlider").value);
            updateTotal();
        }
    });

    // ===== GREEN =====
    $w("#greenSlider").disable();
    $w("#greenText").text = "";
    $w("#greenCheck").onChange(() => {
        if ($w("#greenCheck").checked) {
            $w("#greenSlider").enable();
            $w("#greenText").text = $w("#greenSlider").value.toString();
            green = Number($w("#greenSlider").value);
            updateTotal();
        } else {
            $w("#greenSlider").disable();
            $w("#greenText").text = "";
        }
    });
    $w("#greenSlider").onChange(() => {
        if ($w("#greenCheck").checked) {
            $w("#greenText").text = $w("#greenSlider").value.toString();
            green = Number($w("#greenSlider").value);
            updateTotal();
        }
    });

    // ===== ARMY GREEN ===== (uses camelCase: armyGreenSlider)
    $w("#armyGreenSlider").disable();
    $w("#armyGreenText").text = "";
    $w("#armyGreenCheck").onChange(() => {
        if ($w("#armyGreenCheck").checked) {
            $w("#armyGreenSlider").enable();
            $w("#armyGreenText").text = $w("#armyGreenSlider").value.toString();
            armyGreen = Number($w("#armyGreenSlider").value);
            updateTotal();
        } else {
            $w("#armyGreenSlider").disable();
            $w("#armyGreenText").text = "";
        }
    });
    $w("#armyGreenSlider").onChange(() => {
        if ($w("#armyGreenCheck").checked) {
            $w("#armyGreenText").text = $w("#armyGreenSlider").value.toString();
            armyGreen = Number($w("#armyGreenSlider").value);
            updateTotal();
        }
    });

    // ===== NEON GREEN ===== (uses camelCase: neonGreenSlider)
    $w("#neonGreenSlider").disable();
    $w("#neonGreenText").text = "";
    $w("#neonGreenCheck").onChange(() => {
        if ($w("#neonGreenCheck").checked) {
            $w("#neonGreenSlider").enable();
            $w("#neonGreenText").text = $w("#neonGreenSlider").value.toString();
            neonGreen = Number($w("#neonGreenSlider").value);
            updateTotal();
        } else {
            $w("#neonGreenSlider").disable();
            $w("#neonGreenText").text = "";
        }
    });
    $w("#neonGreenSlider").onChange(() => {
        if ($w("#neonGreenCheck").checked) {
            $w("#neonGreenText").text = $w("#neonGreenSlider").value.toString();
            neonGreen = Number($w("#neonGreenSlider").value);
            updateTotal();
        }
    });

    // ===== BLACK =====
    $w("#blackSlider").disable();
    $w("#blackText").text = "";
    $w("#blackCheck").onChange(() => {
        if ($w("#blackCheck").checked) {
            $w("#blackSlider").enable();
            $w("#blackText").text = $w("#blackSlider").value.toString();
            black = Number($w("#blackSlider").value);
            updateTotal();
        } else {
            $w("#blackSlider").disable();
            $w("#blackText").text = "";
        }
    });
    $w("#blackSlider").onChange(() => {
        if ($w("#blackCheck").checked) {
            $w("#blackText").text = $w("#blackSlider").value.toString();
            black = Number($w("#blackSlider").value);
            updateTotal();
        }
    });

    // ===== VIOLET =====
    $w("#violetSlider").disable();
    $w("#violetText").text = "";
    $w("#violetCheck").onChange(() => {
        if ($w("#violetCheck").checked) {
            $w("#violetSlider").enable();
            $w("#violetText").text = $w("#violetSlider").value.toString();
            violet = Number($w("#violetSlider").value);
            updateTotal();
        } else {
            $w("#violetSlider").disable();
            $w("#violetText").text = "";
        }
    });
    $w("#violetSlider").onChange(() => {
        if ($w("#violetCheck").checked) {
            $w("#violetText").text = $w("#violetSlider").value.toString();
            violet = Number($w("#violetSlider").value);
            updateTotal();
        }
    });

    // ===== Yellow Gold =====
    $w("#yellowGoldSlider").disable();
    $w("#yellowGoldText").text = "";
    $w("#yellowGoldCheck").onChange(() => {
        if ($w("#yellowGoldCheck").checked) {
            $w("#yellowGoldSlider").enable();
            $w("#yellowGoldText").text = $w("#yellowGoldSlider").value.toString();
            yellowGold = Number($w("#yellowGoldSlider").value);
            updateTotal();
        } else {
            $w("#yellowGoldSlider").disable();
            $w("#yellowGoldText").text = "";
        }
    });
    $w("#yellowGoldSlider").onChange(() => {
        if ($w("#yellowGoldCheck").checked) {
            $w("#yellowGoldText").text = $w("#yellowGoldSlider").value.toString();
            yellowGold = Number($w("#yellowGoldSlider").value);
            updateTotal();
        }
    });

    // ===== Red =====
    $w("#redSlider").disable();
    $w("#redText").text = "";
    $w("#redCheck").onChange(() => {
        if ($w("#redCheck").checked) {
            $w("#redSlider").enable();
            $w("#redText").text = $w("#redSlider").value.toString();
            red = Number($w("#redSlider").value);
            updateTotal();
        } else {
            $w("#redSlider").disable();
            $w("#redText").text = "";
        }
    });
    $w("#redSlider").onChange(() => {
        if ($w("#redCheck").checked) {
            $w("#redText").text = $w("#redSlider").value.toString();
            red = Number($w("#redSlider").value);
            updateTotal();
        }
    });

    // ===== Lemon =====
    $w("#lemonSlider").disable();
    $w("#lemonText").text = "";
    $w("#lemonCheck").onChange(() => {
        if ($w("#lemonCheck").checked) {
            $w("#lemonSlider").enable();
            $w("#lemonText").text = $w("#lemonSlider").value.toString();
            lemon = Number($w("#lemonSlider").value);
            updateTotal();
        } else {
            $w("#lemonSlider").disable();
            $w("#lemonText").text = "";
        }
    });
    $w("#lemonSlider").onChange(() => {
        if ($w("#lemonCheck").checked) {
            $w("#lemonText").text = $w("#lemonSlider").value.toString();
            lemon = Number($w("#lemonSlider").value);
            updateTotal();
        }
    });

    // ===== Coffee =====
    $w("#coffeeSlider").disable();
    $w("#coffeeText").text = "";
    $w("#coffeeCheck").onChange(() => {
        if ($w("#coffeeCheck").checked) {
            $w("#coffeeSlider").enable();
            $w("#coffeeText").text = $w("#coffeeSlider").value.toString();
            coffee = Number($w("#coffeeSlider").value);
            updateTotal();
        } else {
            $w("#coffeeSlider").disable();
            $w("#coffeeText").text = "";
        }
    });
    $w("#coffeeSlider").onChange(() => {
        if ($w("#coffeeCheck").checked) {
            $w("#coffeeText").text = $w("#coffeeSlider").value.toString();
            coffee = Number($w("#coffeeSlider").value);
            updateTotal();
        }
    });

    // ===== Magenta =====
    $w("#magentaSlider").disable();
    $w("#magentaText").text = "";
    $w("#magentaCheck").onChange(() => {
        if ($w("#magentaCheck").checked) {
            $w("#magentaSlider").enable();
            $w("#magentaText").text = $w("#magentaSlider").value.toString();
            magenta = Number($w("#magentaSlider").value);
            updateTotal();
        } else {
            $w("#magentaSlider").disable();
            $w("#magentaText").text = "";
        }
    });
    $w("#magentaSlider").onChange(() => {
        if ($w("#magentaCheck").checked) {
            $w("#magentaText").text = $w("#magentaSlider").value.toString();
            magenta = Number($w("#magentaSlider").value);
            updateTotal();
        }
    });

    // ===== Blue =====
    $w("#blueSlider").disable();
    $w("#blueText").text = "";
    $w("#blueCheck").onChange(() => {
        if ($w("#blueCheck").checked) {
            $w("#blueSlider").enable();
            $w("#blueText").text = $w("#blueSlider").value.toString();
            blue = Number($w("#blueSlider").value);
            updateTotal();
        } else {
            $w("#blueSlider").disable();
            $w("#blueText").text = "";
        }
    });
    $w("#blueSlider").onChange(() => {
        if ($w("#blueCheck").checked) {
            $w("#blueText").text = $w("#blueSlider").value.toString();
            violet = Number($w("#blueSlider").value);
            updateTotal();
        }
    });

    // ===== Blue =====
    $w("#skyblueSlider").disable();
    $w("#skyblueText").text = "";
    $w("#skyblueCheck").onChange(() => {
        if ($w("#skyblueCheck").checked) {
            $w("#skyblueSlider").enable();
            $w("#skyblueText").text = $w("#skyblueSlider").value.toString();
            blue = Number($w("#skyblueSlider").value);
            updateTotal();
        } else {
            $w("#skyblueSlider").disable();
            $w("#skyblueText").text = "";
        }
    });
    $w("#skyblueSlider").onChange(() => {
        if ($w("#skyblueCheck").checked) {
            $w("#skyblueText").text = $w("#skyblueSlider").value.toString();
            violet = Number($w("#skyblueSlider").value);
            updateTotal();
        }
    });

    // ===== Navy Blue =====
    $w("#navyBlueSlider").disable();
    $w("#navyBlueText").text = "";
    $w("#navyBlueCheck").onChange(() => {
        if ($w("#navyBlueCheck").checked) {
            $w("#navyBlueSlider").enable();
            $w("#navyBlueText").text = $w("#navyBlueSlider").value.toString();
            navyBlue = Number($w("#navyBlueSlider").value);
            updateTotal();
        } else {
            $w("#navyBlueSlider").disable();
            $w("#navyBlueText").text = "";
        }
    });
    $w("#navyBlueSlider").onChange(() => {
        if ($w("#navyBlueCheck").checked) {
            $w("#navyBlueText").text = $w("#navyBlueSlider").value.toString();
            navyBlue = Number($w("#navyBlueSlider").value);
            updateTotal();
        }
    });

    // ===== Royal Blue =====
    $w("#royalBlueSlider").disable();
    $w("#royalBlueText").text = "";
    $w("#royalBlueCheck").onChange(() => {
        if ($w("#royalBlueCheck").checked) {
            $w("#royalBlueSlider").enable();
            $w("#royalBlueText").text = $w("#royalBlueSlider").value.toString();
            royalBlue = Number($w("#royalBlueSlider").value);
            updateTotal();
        } else {
            $w("#royalBlueSlider").disable();
            $w("#royalBlueText").text = "";
        }
    });
    $w("#royalBlueSlider").onChange(() => {
        if ($w("#royalBlueCheck").checked) {
            $w("#royalBlueText").text = $w("#royalBlueSlider").value.toString();
            royalBlue = Number($w("#royalBlueSlider").value);
            updateTotal();
        }
    });

    // ===== Purple =====
    $w("#purpleSlider").disable();
    $w("#purpleText").text = "";
    $w("#purpleCheck").onChange(() => {
        if ($w("#purpleCheck").checked) {
            $w("#purpleSlider").enable();
            $w("#purpleText").text = $w("#purpleSlider").value.toString();
            purple = Number($w("#purpleSlider").value);
            updateTotal();
        } else {
            $w("#purpleSlider").disable();
            $w("#purpleText").text = "";
        }
    });
    $w("#royalBlueSlider").onChange(() => {
        if ($w("#purpleCheck").checked) {
            $w("#purpleText").text = $w("#purpleSlider").value.toString();
            purple = Number($w("#purpleSlider").value);
            updateTotal();
        }
    });

    function updateTotal() {
        // Sum all color values
        totalQuantity = pink + dijon + white + burntOrange + grey + yellow +
            peach + orange + burgundy + green + armyGreen + neonGreen +
            black + violet + yellowGold + red + lemon + coffee +
            magenta + navyBlue + royalBlue + blue + skyBlue + purple;

        // Update the Total display
        $w("#total").text = totalQuantity.toString();
    }
});

$w('#submit').onClick(() => {
    const fname = $w("#firstNameInput").value;
    const lname = $w("#lastNameInput").value;
    const email = $w("#emailInput").value;
    const phone = $w("#phoneInput").value;

    // Validate required fields
    if (!fname || !lname || !email || !phone) {
        $w("#errorText").text = "❌ Please fill in all fields.";
        $w("#errorText").style.color = "red";
        $w("#errorText").show();
        return;
    }

    // Function to check if at least one checkbox is selected
    const isAnyColorSelected = () => {
        return [
            "#pinkCheck", "#dijonCheck", "#whiteCheck", "#burntOrangeCheck",
            "#greyCheck", "#yellowCheck", "#peachCheck", "#orangeCheck",
            "#burgundyCheck", "#greenCheck", "#armyGreenCheck", "#neonGreenCheck",
            "#blackCheck", "#yellowGoldCheck", "#redCheck", "#lemonCheck",
            "#coffeeCheck", "#magentaCheck", "#violetCheck", "#navyBlueCheck",
            "#royalBlueCheck", "#purpleCheck"
        ].some(id => $w(id).checked);
    };

    if (!isAnyColorSelected()) {
        $w("#errorText").text = "❌ Please select at least one color.";
        $w("#errorText").style.color = "red";
        $w("#errorText").show();
        return;
    }

    // Create color summary for values > 0
    const colorSummary = [];

    if (pink > 0) colorSummary.push(`pink=${pink}`);
    if (dijon > 0) colorSummary.push(`dijon=${dijon}`);
    if (white > 0) colorSummary.push(`white=${white}`);
    if (burntOrange > 0) colorSummary.push(`burntOrange=${burntOrange}`);
    if (grey > 0) colorSummary.push(`grey=${grey}`);
    if (yellow > 0) colorSummary.push(`yellow=${yellow}`);
    if (peach > 0) colorSummary.push(`peach=${peach}`);
    if (orange > 0) colorSummary.push(`orange=${orange}`);
    if (burgundy > 0) colorSummary.push(`burgundy=${burgundy}`);
    if (green > 0) colorSummary.push(`green=${green}`);
    if (armyGreen > 0) colorSummary.push(`armyGreen=${armyGreen}`);
    if (neonGreen > 0) colorSummary.push(`neonGreen=${neonGreen}`);
    if (black > 0) colorSummary.push(`black=${black}`);
    if (yellowGold > 0) colorSummary.push(`yellowGold=${yellowGold}`);
    if (red > 0) colorSummary.push(`red=${red}`);
    if (lemon > 0) colorSummary.push(`lemon=${lemon}`);
    if (coffee > 0) colorSummary.push(`coffee=${coffee}`);
    if (magenta > 0) colorSummary.push(`magenta=${magenta}`);
    if (violet > 0) colorSummary.push(`violet=${violet}`);
    if (navyBlue > 0) colorSummary.push(`navyBlue=${navyBlue}`);
    if (royalBlue > 0) colorSummary.push(`royalBlue=${royalBlue}`);
    if (purple > 0) colorSummary.push(`purple=${purple}`);

    const colorsText = colorSummary.join(", ");

    // Save to CMS collection
    wixData.insert("SpongeColorFormData", {
            firstName: fname,
            lastName: lname,
            email: email,
            phone: phone,
            color: colorsText,
            total: totalQuantity
        })
        .then(() => {
            $w("#errorText").text = "✅ Form submitted successfully! We will contact you shortly.";
            $w("#errorText").style.color = "green";
            $w("#errorText").show();

            // Optional: reset form fields
            $w("#firstNameInput").value = "";
            $w("#lastNameInput").value = "";
            $w("#emailInput").value = "";
            $w("#phoneInput").value = "";

            const colorCheckboxIds = [
                "#pinkCheck", "#dijonCheck", "#whiteCheck", "#burntOrangeCheck",
                "#greyCheck", "#yellowCheck", "#peachCheck", "#orangeCheck",
                "#burgundyCheck", "#greenCheck", "#armyGreenCheck", "#neonGreenCheck",
                "#blackCheck", "#yellowGoldCheck", "#redCheck", "#lemonCheck",
                "#coffeeCheck", "#magentaCheck", "#violetCheck", "#navyBlueCheck",
                "#royalBlueCheck", "#purpleCheck"
            ];
            // ✅ Reset checkboxes
            colorCheckboxIds.forEach(id => $w(id).checked = false);

        })
        .catch((err) => {
            console.error("Error saving form:", err);
            $w("#errorText").text = "❌ Something went wrong. Please try again.";
            $w("#errorText").style.color = "red";
            $w("#errorText").show();
        });
});