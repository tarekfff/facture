
import { useRoute } from '@react-navigation/native';
import { Image, StyleSheet, Platform, ScrollView, TextInput, TouchableOpacity, View, Text, Button, Alert, Keyboard } from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/FontAwesome'; // You can use any icon from FontAwesome


import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { SQLiteProvider, useSQLiteContext, type SQLiteDatabase } from 'expo-sqlite';
import numberToFrench from "@/app/numberToFrench";


import Checkbox from 'expo-checkbox';
import generateAndShareExcel from "@/app/generateExcel"
// Define types for item objects
type Item = {
  id: number;
  name: string | null;
  quantity: number | null;
  u: number | null;
  price: number | null;
};


const edit = () => {

  const db = useSQLiteContext();


  const route = useRoute(); // Get the route object
  const { id } = route.params; // Extract the parameters




  const [text, setText] = useState<string>(""); // Initialize state with explicit types
  const [nbr, setNbr] = useState(0); // Initialize state with explicit types

  const [date, setDate] = useState<Date>(new Date()); // Initialize date as a Date object
  const [show, setShow] = useState<boolean>(false); // Control date picker visibility
  const [isFocused, setIsFocused] = useState<boolean>(false); // Track input focus state
  const [items, setItems] = useState<Item[]>([]); // State for item list, with explicit array of `Item` type
  const [facturFormat, setFacturFormat] = useState("normal");
  const [total, setTotal] = useState(0);
  const [lettre, setLetter] = useState("");


  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    const currentDate = selectedDate || date; // Use selected date or keep current date
    setShow(Platform.OS === 'ios' ? true : false); // Close picker on Android, stay open on iOS
    setDate(currentDate); // Update date state
  };

  const showDatePicker = () => {
    setShow(true); // Display the date picker
  };

  const formatDate = (date: Date): string => {
    const day = String(date.getDate()).padStart(2, '0'); // Add leading zero if day < 10
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Add leading zero if month < 10
    const year = date.getFullYear(); // Get the full year (yyyy)
    return `${day}/${month}/${year}`; // Return formatted date
  };

  const formattedDate = formatDate(date); // Get the formatted date in dd/mm/yyyy format

  // Function to add a new item
  const addItem = () => {
    const newItem: Item = {
      id: items[items.length - 1].id + 1, // Ensure unique ID
      name: null,
      quantity: null,
      u: null,
      price: null
    };
    setItems([...items, newItem]); // Add new item by spreading the existing array and adding a new object
  };


  // Function to update an item by id
  const updateItem = (id: number, newName: string, newQuantity: number | null, newU: number, newpPrice: number) => {


    const updatedItems = items.map(item =>
      item.id === id ? { ...item, name: newName, quantity: newQuantity, U: newU, price: newpPrice } : item
    );
    setItems(updatedItems); // Update state with modified array
    console.log(updatedItems);
  };



  const createTwoButtonAlert = (id: number) =>
    Alert.alert('Supprimer Designation', 'Vous vouller Supprimer ' + items.find(item => item.id === id)?.name, [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel Pressed'),
        style: 'cancel',
      },
      {
        text: 'OK', onPress: () => {
          const updatedItems = items.filter(item => item.id !== id);
          // Update the state with the new list of items
          setItems(updatedItems);
        }
      },
    ]);


  const deleteItems = (id: number) => {

    createTwoButtonAlert(id);

    console.log(`Deleted item with id: ${id}`);
  }

  const calculateTotal = () => {
    return items.reduce((total, item) => {
      const itemPrice = item.price ?? 0; // Fallback to 0 if price is null or undefined
      const itemQuantity = item.quantity ?? 0; // Fallback to 0 if quantity is null or undefined
      return total + (itemPrice * itemQuantity); // Calculate total price for each item and add to the total
    }, 0);
  };

  function saveFacture() {
    console.log(items);
    generateAndShareExcel(items, total, formatDate(date), facturFormat, text, nbr, db, lettre);
  }


  async function setup() {
    try {
      const firstRow = await db.getFirstAsync('SELECT * FROM facture where id=' + id);
      // console.log(firstRow);
      const allRows = await db.getAllAsync('SELECT * FROM item where facture_id=' + id);
      console.log(allRows);

      setText(firstRow.doit);
      setFacturFormat(firstRow.form);
      setNbr(String(firstRow.num));
      setItems(allRows);
      // Log the result or set a message to the state
    } catch (error) {
      console.error('Error creating table:', error);
    }
  }

  useEffect(() => {


    setup();

    const newTotal = calculateTotal();
    setLetter(numberToFrench(newTotal)); // Use newTotal directly here
  }, [id]);



  useEffect(() => {
    // Calculate total first
    const newTotal = calculateTotal();

    // Set the total to state
    setTotal(newTotal);

    // Now, use the updated total value to calculate the letter representation
    try {
      setLetter(numberToFrench(newTotal)); // Use newTotal directly here
    } catch (e) {
      console.log(e);
    }
  }, [items]);


  return (
    <ScrollView style={styles.home}>


      {/* facture format choose Input */}
      <Text style={[styles.label, { marginLeft: 10 }]}>Facture :</Text>

      <View style={styles.containerF}>



        <TouchableOpacity onPress={() => setFacturFormat("normal")}>
          <View style={styles.checkboxContainer}>
            <Checkbox
              value={(facturFormat == "normal") ?? true}
              onValueChange={(newValue) => {

                setFacturFormat("normal");
              }}
              style={styles.checkbox}
            />
            <Text style={styles.labelc}>Normal</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setFacturFormat("proformat")}>

          <View style={styles.checkboxContainer}>
            <Checkbox
              value={(facturFormat == "proformat") ?? true}
              onValueChange={(newValue) => {

                setFacturFormat("proformat");
              }}
              style={styles.checkbox}
            />
            <Text style={styles.labelc}>Pro Fotmat</Text>
          </View>

        </TouchableOpacity>



        <TouchableOpacity onPress={() => setFacturFormat("bon")}>
          <View style={styles.checkboxContainer}>
            <Checkbox
              value={(facturFormat == "bon") ?? true}
              onValueChange={(newValue) => {

                setFacturFormat("bon");
              }}
              style={styles.checkbox}
            />
            <Text style={styles.labelc}>Bon</Text>
          </View>
        </TouchableOpacity>


      </View>

      <View style={styles.containerS}>
        <Text style={styles.label}>numéro:</Text>
        <View style={styles.inputContainerSmall}>
          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputFocus
            ]}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="N°"
            placeholderTextColor="#9ca3af"
            value={nbr}
            keyboardType="numeric" // Add this prop
            onChangeText={(text) => {
              // Ensure only numbers are stored

              setNbr(text);
            }}
          />

        </View>
      </View>


      {/* First Input */}
      <View style={styles.container}>
        <Text style={styles.label}>Doit :</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputFocus // Apply focus style conditionally
            ]}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Saisir le montant dû de la facture"
            placeholderTextColor="#9ca3af"
            value={text}
            onChangeText={setText}
          />
        </View>
      </View>

      {/* Second Input with Date Picker */}
      <View style={styles.container}>
        <Text style={styles.label}>Select Date:</Text>

        <TouchableOpacity
          style={styles.inputContainer}
          onPress={showDatePicker} // Open date picker when icon is clicked
        >



          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputFocus, // Apply focus style conditionally
            ]}
            placeholder="Select a date"
            value={formattedDate} // Display the formatted date in the input
            editable={false} // Disable manual editing of the input
          />

          <Icon name="calendar" size={20} color="#6B7280" />


        </TouchableOpacity>

        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            value={date}
            mode="date"
            display="default"
            onChange={onChange}
          />
        )}
      </View>

      {
        items.map(item => (

          <View key={item.id} style={styles.items} >
            <View style={styles.container}>
              <Text style={styles.label}>Désignation des ouvrages :</Text>
              <View style={styles.inputContainerSmall}>
                <TextInput
                  style={[
                    styles.input,
                    isFocused && styles.inputFocus
                  ]}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="D des ouvrages :"
                  placeholderTextColor="#9ca3af"
                  value={item.name ?? undefined}
                  onChangeText={(text) => updateItem(item.id, text, item.quantity, item.u, item.price)}
                />
              </View>
            </View>

            <View style={styles.containerS}>
              <Text style={styles.label}>Quantity:</Text>
              <View style={styles.inputContainerSmall}>
                <TextInput
                  style={[
                    styles.input,
                    isFocused && styles.inputFocus
                  ]}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Qte"
                  placeholderTextColor="#9ca3af"
                  keyboardType="numeric" // Add this prop

                  value={item.quantity ? String(item.quantity) : undefined}
                  onChangeText={(text) => {
                    // Parse the text to a number and update the item
                    const isValidNumber = !isNaN(Number(text)) && text.trim() !== "";

                    // If valid, parse the number, otherwise set it to null or handle the invalid case
                    const parsedQuantity = isValidNumber ? parseInt(text, 10) : null;



                    updateItem(item.id, item.name, parsedQuantity, item.u, item.price);
                  }}
                />
              </View>
            </View>

            <View style={styles.containerS}>
              <Text style={styles.label}>U:</Text>
              <View style={styles.inputContainerSmall}>
                <TextInput
                  style={[
                    styles.input,
                    isFocused && styles.inputFocus
                  ]}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="u"
                  value={item.u ? String(item.u) : undefined}
                  keyboardType="numeric" // Add this prop
                  onChangeText={(text) => {
                    // Parse the text to a number and update the item
                    const isValidNumber = !isNaN(Number(text)) && text.trim() !== "";

                    // If valid, parse the number, otherwise set it to null or handle the invalid case
                    const parsedU = isValidNumber ? parseInt(text, 10) : null;
                    updateItem(item.id, item.name, item.quantity, parsedU, item.price);
                  }}
                />
              </View>
            </View>

            <View style={styles.containerS}>
              <Text style={styles.label}>Price:</Text>
              <View style={styles.inputContainerSmall}>
                <TextInput
                  style={[
                    styles.input,
                    isFocused && styles.inputFocus
                  ]}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Montant"
                  placeholderTextColor="#9ca3af"
                  keyboardType="numeric" // Add this prop
                  value={item.price ? String(item.price) : undefined}
                  onChangeText={(text) => {
                    // Parse the text to a number and update the item
                    const isValidNumber = !isNaN(Number(text)) && text.trim() !== "";

                    // If valid, parse the number, otherwise set it to null or handle the invalid case
                    const parsedPrice = isValidNumber ? parseInt(text, 10) : null;
                    updateItem(item.id, item.name, item.quantity, item.u, parsedPrice);
                  }}

                />
              </View>
            </View>

            <View style={styles.containerS}>
              <View style={styles.containerSF}>
                <Text style={styles.label}>Price Of element:</Text>
                <Text style={styles.label}>
                  {(item.price && item.quantity) ? (item.price * item.quantity) : 0} DA
                </Text>
              </View>

              <View>
                <TouchableOpacity onPress={() => deleteItems(item.id)}>
                  <Icon name="trash" size={30} color="red" />
                </TouchableOpacity>

              </View>


            </View>


          </View>
        ))
      }



      <View style={styles.containerB}>
        <View style={styles.containerFi2}>
          <TouchableOpacity style={styles.addBtnContainer2} onPress={() => {
            Keyboard.dismiss();
            addItem()
          }
          }>
            <Text style={styles.addBtnText}>
              +
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.label}> Total : {total} DA</Text>
      </View>


      {/* lETTRE Input */}
      <View style={styles.container}>
        <Text style={styles.label}>Chiffre en lettres :</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputFocus // Apply focus style conditionally
            ]}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Saisir chiffre en lettres"
            placeholderTextColor="#9ca3af"
            value={lettre}
            onChangeText={setLetter}
          />
        </View>
      </View>


      <View style={styles.containerFi}>
        <TouchableOpacity style={styles.addBtnContainer} onPress={() => saveFacture()}>
          <Text style={styles.addBtnText}>
            suavegarder et Partager
          </Text>
        </TouchableOpacity>
      </View>

    </ScrollView >
  );
}

const styles = StyleSheet.create({
  items: {
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 20,
  },
  navbar: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
  },

  checkboxContainer: {

    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 0,
    gap: 2,
  },
  checkbox: {
    alignSelf: 'center',
  },


  containerF: {
    marginBottom: 5,
    flexDirection: 'row',
    flexWrap: 'wrap',  // Allow wrapping of items
    padding: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    maxHeight: 200, // Max height for 2 rows

  },


  container: {
    marginBottom: 5,
    flexDirection: 'column',
    padding: 10,
    alignItems: 'flex-start',
  },
  containerS: {
    marginBottom: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between",
    padding: 10,


  },

  containerSF: {

    flexDirection: 'row',
    alignItems: 'center',

    flex: 0.9,
  },

  containerB: {
    margin: 20,
    flexDirection: 'row',
    justifyContent: "space-between",
    alignItems: 'center',
  },

  containerFi2: {

    width: 50,
    height: 50,
    backgroundColor: "#60a5fa",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#60a5fa',
  },
  containerFi: {
    margin: 20,

    backgroundColor: "#60a5fa",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#60a5fa',
  },
  addBtnContainer: {
    flex: 1,
    alignItems: 'center',
    width: "100%",
    height: "100%",
    justifyContent: 'center',
    padding: 16,

  },

  addBtnContainer2: {
    flex: 1,
    alignItems: 'center',
    width: "100%",
    height: "100%",
    justifyContent: 'center',

    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#60a5fa',
  },

  addBtnText: {
    fontSize: 22,
    color: "#fff",
  },

  label: {
    fontSize: 18,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 8,
    flex: 0.4,
  },
  labelc: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 0,
    flex: 0,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',

    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 6,
    flex: 1,
    backgroundColor: '#f9fafb',
    borderWidth: 1.3,
    borderColor: '#38bdf8',
  },
  inputContainerSmall: {
    flexDirection: 'row',
    alignItems: 'center',

    borderRadius: 8,
    paddingHorizontal: 5,
    paddingVertical: 5,
    flex: 1,

    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#38bdf8',
  },
  input: {
    flex: 1,
    fontSize: 21,
    color: '#1f2937',
    paddingVertical: 10,

  },
  inputFocus: {
    borderColor: '#3b82f6',
  },
  iconContainer: {
    paddingHorizontal: 10,
  },

  home: {},
});

export default edit;