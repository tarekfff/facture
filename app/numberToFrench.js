export default function numberToFrench(n) {
    const frenchNumbers = [
        { value: 0, word: "zéro" },
        { value: 1, word: "un" },
        { value: 2, word: "deux" },
        { value: 3, word: "trois" },
        { value: 4, word: "quatre" },
        { value: 5, word: "cinq" },
        { value: 6, word: "six" },
        { value: 7, word: "sept" },
        { value: 8, word: "huit" },
        { value: 9, word: "neuf" },
        { value: 10, word: "dix" }
    ];

    const teens = [
        { value: 11, word: "onze" },
        { value: 12, word: "douze" },
        { value: 13, word: "treize" },
        { value: 14, word: "quatorze" },
        { value: 15, word: "quinze" },
        { value: 16, word: "seize" },
        { value: 17, word: "dix-sept" },
        { value: 18, word: "dix-huit" },
        { value: 19, word: "dix-neuf" }
    ];

    const tens = [
        { value: 20, word: "vingt" },
        { value: 30, word: "trente" },
        { value: 40, word: "quarante" },
        { value: 50, word: "cinquante" },
        { value: 60, word: "soixante" },
        { value: 70, word: "soixante-dix" },
        { value: 80, word: "quatre-vingt" },
        { value: 90, word: "quatre-vingt-dix" }
    ];

    // Handle small numbers (0 to 19)
    if (n < 10) {
        return frenchNumbers[n].word;
    } else if (n < 20) {
        return teens[n - 11].word;
    }

    // Handle tens (20-99)
    else if (n < 100) {
        const ten = Math.floor(n / 10) * 10;
        const remainder = n % 10;

        if (ten === 70 || ten === 90) {
            // Special case for 70-79 and 90-99 in French
            return numberToFrench(ten - 10) + '-' + numberToFrench(10 + remainder);
        }

        const tenWord = tens.find(t => t.value === ten).word;
        if (remainder === 0) {
            return tenWord;
        } else if (ten === 80 && remainder === 1) {
            return `${tenWord}-et-${frenchNumbers[remainder].word}`;
        } else {
            return `${tenWord}-${frenchNumbers[remainder].word}`;
        }
    }

    // Handle hundreds (100-999)
    else if (n < 1000) {
        const hundred = Math.floor(n / 100);
        const remainder = n % 100;
        const hundredPart = hundred === 1 ? "cent" : `${frenchNumbers[hundred].word} cent`;
        if (remainder === 0) {
            return hundredPart;
        } else {
            return `${hundredPart} ${numberToFrench(remainder)}`;
        }
    }

    // Handle thousands (1000-999999)
    else if (n < 1000000) {
        const thousand = Math.floor(n / 1000);
        const remainder = n % 1000;
        const thousandPart = thousand === 1 ? "mille" : `${numberToFrench(thousand)} mille`;
        if (remainder === 0) {
            return thousandPart;
        } else {
            return `${thousandPart} ${numberToFrench(remainder)}`;
        }
    }

    // Handle millions (1 million - 999 million)
    else if (n < 1000000000) {
        const million = Math.floor(n / 1000000);
        const remainder = n % 1000000;
        const millionPart = million === 1 ? "un million" : `${numberToFrench(million)} millions`;
        if (remainder === 0) {
            return millionPart;
        } else {
            return `${millionPart} ${numberToFrench(remainder)}`;
        }
    }

    // Handle billions (1 billion and above)
    else {
        const billion = Math.floor(n / 1000000000);
        const remainder = n % 1000000000;
        const billionPart = billion === 1 ? "un milliard" : `${numberToFrench(billion)} milliards`;
        if (remainder === 0) {
            return billionPart;
        } else {
            return `${billionPart} ${numberToFrench(remainder)}`;
        }
    }
}

