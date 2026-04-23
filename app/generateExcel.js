import XLSX from 'xlsx-js-style';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';



const generateAndShareExcel = async (items, totalPrice, date, facturFormat, text, nbr, db, lettre) => {
  try {

    const totalInFrench = lettre;
    // Transforming items data to match the table format with an empty first column (order column)

    const data = [];
    let skipNext = false;
    let skipNextC = 0;
    let maxLength = 20;

    await items.forEach((item) => {
      var phras = '';
      let nameArray = item.name ? item.name.split(" ") : [];
      let i = 0;
      var max = 0;

      // Build the phras string with line breaks when exceeding 20 characters
      while (i < nameArray.length) {
        // Check if adding the next word would exceed the limit
        if (max + nameArray[i].length <= 22) {
          phras += (phras ? ' ' : '') + nameArray[i];
          max += nameArray[i].length + 1; // Account for space
          i++;
          console.log("not yut");
        } else {
          // Move to a new line when exceeding 20 characters
          phras += "\n" + nameArray[i];
          max = nameArray[i].length + 1; // Reset max to length of new word
          i++;
          console.log("Splited");
          skipNext = true;
        }
      }


      // Check if the item's name exceeds maxLength
      data.push([
        { v: phras, t: "s", s: { alignment: { wrapText: true } } },

        { v: '', t: 's' },
        { v: '', t: 's' },
        { v: (item.U || 0).toString(), t: 's' },
        { v: (item.quantity || 0).toString(), t: 's' },
        { v: (item.price || 0).toString(), t: 's' },
        { v: '', t: 's' },
        { v: ((item.price || 0) * (item.quantity || 0)), t: 's' },
        { v: '', t: 's' },
      ]);

      // Handle the rest of your logic here
      if (skipNext) {
        //      data.push([
        //       { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' },
        //    ]);
        //    skipNext = false;
        //    skipNextC++;
      }

    });

    // Define the header row
    const header = [
      { v: 'Désignation des ouvrages', t: 's', s: { font: { bold: false, sz: 14 }, alignment: { horizontal: 'center' } } },
      { v: '', t: 's' },
      { v: '', t: 's' },
      { v: 'U', t: 's', s: { font: { bold: false, sz: 14 }, alignment: { horizontal: 'center' } } },
      { v: 'Qte', t: 's', s: { font: { bold: false, sz: 14 }, alignment: { horizontal: 'center' } } },
      { v: 'P.Unitaire(da)', t: 's', s: { font: { bold: false, sz: 14 }, alignment: { horizontal: 'center' } } },
      { v: '', t: 's' },
      { v: 'Montant(da)', t: 's', s: { font: { bold: false, sz: 14 }, alignment: { horizontal: 'center' } } },
      { v: '', t: 's' },
    ];

    // Title Rows (These will be centered and merged)
    const worksheetData = [
      [{ v: BUSINESS_INFO.name, t: 's', s: { font: { bold: true, sz: 20 }, alignment: { horizontal: 'center', vertical: 'center' } } }],
      [{ v: BUSINESS_INFO.specialty, t: 's', s: { font: { bold: true, sz: 16 }, alignment: { horizontal: 'center', vertical: 'center' } } }],
      [{ v: `CARTE D'ARTISAN N°:${BUSINESS_INFO.artisanCard}`, t: 's', s: { font: { bold: true, sz: 16 }, alignment: { horizontal: 'center', vertical: 'center' } } }],
      [{ v: `Adresse : ${BUSINESS_INFO.address}`, t: 's', s: { font: { bold: true, sz: 14 }, alignment: { horizontal: 'center', vertical: 'center' } } }],
      [{ v: '', t: 's' }, { v: `NIF: ${BUSINESS_INFO.nif}`, t: 's', s: { font: { bold: true, sz: 14 }, alignment: { horizontal: 'left', vertical: 'center' } } }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: `Tel: ${BUSINESS_INFO.tel}`, t: 's', s: { font: { bold: true, sz: 14 }, alignment: { horizontal: 'center', vertical: 'center' } } }],
      [{ v: '', t: 's' }, { v: `N°: ARTICLE :${BUSINESS_INFO.articleNumber}`, t: 's', s: { font: { bold: true, sz: 14 }, alignment: { horizontal: 'left', vertical: 'center' } } }],
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [{ v: "Date : " + date, t: 's', s: { font: { bold: false, sz: 14 }, alignment: { horizontal: 'right', vertical: 'center' } } }], // Empty row for spacing
      [{ v: facturFormat == "normal" ? "FACTURE N°" + nbr : (facturFormat == "proformat" ? "FACTURE PRO FORMAT N°" + nbr : "Bon N°" + nbr + " pour"), t: 's', s: { font: { bold: true, sz: 20 }, alignment: { horizontal: 'center', vertical: 'center' } } }],
      [{ v: "Doit : " + text, t: 's', s: { font: { bold: true, sz: 15 }, alignment: { horizontal: 'left', vertical: 'center' } } }],

      header, // Header row
      ...data, // Data rows
      [{ v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: '', t: 's' }, { v: 'Totale', t: 's' }, { v: totalPrice, t: 's' }],
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [], // Empty row for spacing
      [{ v: `Arretée la présente facture ${facturFormat === "normal" ? "" : "PRO FORMAT"} a la somme de : ${totalInFrench} DA.`, t: 's', s: { font: { bold: false, sz: 14 }, alignment: { horizontal: 'left', vertical: 'center' } } }],
    ];

    // Merging title rows to span columns correctly
    const ws = XLSX.utils.aoa_to_sheet(worksheetData);

    ws['!merges'] = [
      { s: { r: 0, c: 0 }, e: { r: 0, c: 9 } }, // Merge columns B to F for the first title
      { s: { r: 1, c: 0 }, e: { r: 1, c: 9 } }, // Merge columns B to F for the second title
      { s: { r: 2, c: 0 }, e: { r: 2, c: 9 } }, // Merge columns B to F for the third title
      { s: { r: 3, c: 0 }, e: { r: 3, c: 9 } }, // Merge columns B to F for the fourth title

      { s: { r: 4, c: 1 }, e: { r: 4, c: 4 } }, // Merge Name to Price (B to E)
      { s: { r: 4, c: 6 }, e: { r: 4, c: 9 } }, // Merge Total Price to Tel (F to K)

      { s: { r: 5, c: 1 }, e: { r: 5, c: 5 } },  // Merge N°: ARTICLE to NIF (B to K)
      { s: { r: 9, c: 0 }, e: { r: 9, c: 8 } },
      { s: { r: 10, c: 0 }, e: { r: 10, c: 9 } },
      { s: { r: 11, c: 0 }, e: { r: 11, c: 9 } },



      {
        s: { r: 12, c: 0 },
        e: { r: 12, c: 2 }
      },
      ...data.map((_, index) => ({
        s: { r: 12 + index + 1, c: 0 },
        e: { r: 12 + index + 1, c: 2 }
      })),

      {
        s: { r: 12, c: 5 },
        e: { r: 12, c: 6 }
      },

      ...data.map((_, index) => ({
        s: { r: 12 + index + 1, c: 5 },
        e: { r: 12 + index + 1, c: 6 }
      })),

      {
        s: { r: 12, c: 7 },
        e: { r: 12, c: 8 }
      },

      ...data.map((_, index) => ({
        s: { r: 12 + index + 1, c: 7 },
        e: { r: 12 + index + 1, c: 8 }
      })),



      { s: { r: 31, c: 0 }, e: { r: 31, c: 9 } },



    ];

    // Set page size and other settings for A4 paper
    ws['!pageSetup'] = {
      paperSize: 9, // A4 paper size
      fitToPage: true,
      orientation: 'portrait',
      margins: { left: 1, right: 1, top: 1, bottom: 1 } // Center the content with margins
    };


    const startingRow = 13; // Index for starting row adjustment

    // Modify the row height only for rows starting from the 14th index
    ws['!rows'] = worksheetData.map((row, index) => {
      if (index >= startingRow && index < startingRow + data.length + 1) {
        // Check if row is a single cell object or an array
        const cell = Array.isArray(row) ? row[0] : row; // Take the first element if it's an array

        if (cell && cell.v) {
          console.log('splited ', cell.v);
          return { hpx: cell.v.split('\n').length * 20 }; // Adjust height based on line breaks
        }
      }
      // No height adjustment for earlier rows or empty rows
      return {};
    });



    // Apply borders and styles to all data rows (except the first empty column)
    const borderStyle = {
      top: { style: 'thin', color: { rgb: '000000' } },
      right: { style: 'thin', color: { rgb: '000000' } },
      bottom: { style: 'thin', color: { rgb: '000000' } },
      left: { style: 'thin', color: { rgb: '000000' } }
    };



    const applyBordersToCells = (startRow, totalColumns) => {
      const endRow = startRow + items.length + 2 + skipNextC;
      for (let rowIndex = startRow; rowIndex < endRow; rowIndex++) {
        for (let colIndex = 0; colIndex < totalColumns; colIndex++) {  // Start from column index 0 
          const cellAddress = XLSX.utils.encode_cell({ r: rowIndex, c: colIndex });
          if (!ws[cellAddress]) {
            ws[cellAddress] = {}; // Create cell if it doesn't exist
          }
          if (rowIndex < endRow - 1) {
            if (rowIndex > startRow) {
              ws[cellAddress].s = {
                ...ws[cellAddress].s, // Preserve existing styles
                border: borderStyle,
                alignment: { horizontal: 'left', wrapText: true, vertical: 'center' },
                font: { sz: 14 }
              };
            } else {
              ws[cellAddress].s = {
                ...ws[cellAddress].s, // Preserve existing styles
                border: borderStyle,
                alignment: { horizontal: 'left', vertical: 'center' },
                font: { sz: 14 }
              };
            }


          }

          else {
            if (!(colIndex < totalColumns - 2)) {
              ws[cellAddress].s = {
                ...ws[cellAddress].s, // Preserve existing styles
                border: borderStyle,
                alignment: {
                  horizontal: 'left', wrapText: true, vertical: 'center'
                },
                font: { sz: 14 }
              };
            }
          }
        }
      }
    };


    // Apply borders starting from the row after the header
    applyBordersToCells(12, header.length);


    const formatDate = (date) => {
      const day = String(date.getDate()).padStart(2, '0'); // Convert day to string and pad with leading zero
      const month = String(date.getMonth() + 1).padStart(2, '0'); // Convert month to string and pad with leading zero
      const year = date.getFullYear(); // Get the full year (yyyy)
      return `${day}-${month}-${year}`; // Return formatted date
    };




    const now = new Date();
    const timestamp = `${now.getHours()}-${now.getMinutes()}-${now.getSeconds()}`;
    const fileName = `factur_${formatDate(now)}_${timestamp}.xlsx`;

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Factur Data');

    // Writing the workbook to a base64 string
    const wbout = XLSX.write(wb, { type: 'base64', bookType: 'xlsx' });
    const uri = FileSystem.cacheDirectory + fileName; // Use the updated file name
    console.log(`Writing to ${uri}`);



    // Writing to the file system and sharing
    await FileSystem.writeAsStringAsync(uri, wbout, {
      encoding: FileSystem.EncodingType.Base64
    });

    // Assuming db is properly initialized with a compatible library

    // Inserting facture and getting the facture_id
    const insertFactureResults = await db.runAsync(`
  INSERT INTO facture (doit, num, date, form, path)
  VALUES (?, ?, ?, ?, ?);
`, [text, nbr, date, facturFormat, uri]);

    console.log('Insert Result:', insertFactureResults);

    const facture_id = insertFactureResults.lastInsertRowId; // Assuming `insertId` gives the last inserted row ID
    console.log("Facture ID:", facture_id);

    // Insert items with the facture_id
    const insertItemPromises = items.map((item) => {
      console.log("insert item ID:", item);

      return db.runAsync(`
      INSERT INTO item (name, price, quantity, u, facture_id)
      VALUES (?, ?, ?, ?, ?);
    `, [item.name, item.price, item.quantity, item.u, facture_id]);
    });

    // Wait for all insertions to complete
    Promise.all(insertItemPromises).then(() => {
      console.log('All items inserted successfully');
    }).catch((error) => {
      console.log('Error inserting items:', error);
    });






    await Sharing.shareAsync(uri, {
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      dialogTitle: 'Share your Excel file',
      UTI: 'com.microsoft.excel.xlsx'
    });
  } catch (error) {
    console.error('Error generating or sharing the Excel file:', error);
  }
};

export default generateAndShareExcel;
