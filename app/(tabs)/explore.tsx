import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Image, Platform, ScrollView, Text, View, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { SQLiteProvider, useSQLiteContext, type SQLiteDatabase } from 'expo-sqlite';
import { useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native'; // Import this hook

import Icon from 'react-native-vector-icons/AntDesign';

import Icon2 from 'react-native-vector-icons/Ionicons';
import Icon3 from 'react-native-vector-icons/FontAwesome'; // You can use any icon from FontAwesome

import * as Sharing from 'expo-sharing';
import { Link, useNavigation } from '@react-navigation/native';
import React from 'react';

import { SwipeRow } from 'react-native-swipe-list-view';


export default function TabTwoScreen() {


  const db = useSQLiteContext();


  const [factures, setFactures] = useState([]);

  const truncateText = (text, wordLimit) => {
    const words = text.split(' ');
    if (words.length > wordLimit) {
      return words.slice(0, wordLimit).join(' ') + '...'; // Add ellipsis if more words
    }
    return text; // Return original text if within limit
  };

  const getFacture = async () => {
    const result = await db.getAllAsync('SELECT * FROM facture');
    if (result) {
      setFactures(result);
      console.log(result);
    }



  }


  const createTwoButtonAlert = (id) =>
    Alert.alert('Supprimer Facture', 'Vous vouller Supprimer ' + factures.find(item => item.id === id)?.doit, [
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
    ]);[]

  const deleteFacture = async (id) => {
    try {
      await db.runAsync('delete from facture where id=' + id);
    } catch (e) {
      console.error("Error deleting facture + " + e);
    } finally {
      getFacture();
    }



  }



  useFocusEffect(
    React.useCallback(() => {
      // Fetch data when the screen is focused
      getFacture();
    }, [])
  );

  const sharingXal = async (uri: string) => {
    try {
      await Sharing.shareAsync(uri, {
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        dialogTitle: 'Share your Excel file',
        UTI: 'com.microsoft.excel.xlsx'
      });
    } catch (error) {
      console.error('Error generating or sharing the Excel file:', error);
    }
  }

  const navigation = useNavigation();


  return (
    <ScrollView>
      <View style={styles.titleContainer}>
        <ThemedText type="title">Historique</ThemedText>
      </View>
      <View style={styles.lists}>


        {
          factures.length ?
            (
              factures.map(facture => (

                <SwipeRow
                  key={facture.id}
                  leftOpenValue={50}  // Amount to open when swiped right

                  friction={20}  // Makes the swipe slower and more "dragged"
                  tension={50}  // Increases the spring effect

                >
                  {/* Hidden Delete Button */}
                  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', width: 50 }}>
                    <TouchableOpacity onPress={() => deleteFacture(facture.id)}>
                      <Icon3 name="trash" size={45} color="red" />
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity
                    onPress={() => navigation.navigate('edit', { id: facture.id })} // Navigate with the id
                  >

                    <View style={styles.list} >
                      <View style={styles.list1}>
                        <Icon2
                          name="document"
                          size={55}
                          color={facture.form === "proformat" ? "#fca5a5" : (facture.form === "normal" ? "#a7f3d0" : "#67e8f9")}
                        />

                        <View style={styles.list2}>
                          <Text style={styles.label}>
                             {truncateText(facture.doit, 3)} N°{facture.num}
                          </Text>

                          <Text style={styles.labelDate}>
                            {facture.form === "proformat" ? "proformat " : (facture.form === "bon" ? "Bon :" : null)}at :{facture.date}
                          </Text>
                        </View>


                      </View>
                      <TouchableOpacity onPress={() => sharingXal(facture.path)}>

                        <Icon name="sharealt" size={30} color="#6B7280" />
                      </TouchableOpacity>


                    </View>

                  </TouchableOpacity>
                </SwipeRow>
              ))
            )
            : (
              <View style={styles.titleContainer}>
                <ThemedText type="title"> Aucan facture ajouter</ThemedText>
              </View>
            )
        }

      </View>


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    marginTop: 80,
    marginBottom: 40,
    alignItems: "center"
  },
  lists: {
    margin: 10,
    flex: 1,
    flexDirection: "column",
    gap: 10,
  },
  list: {
    backgroundColor: "#fff",
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 8,
    alignItems: "center",
    flexWrap: 'wrap', 
  },

  list1: {
    flexDirection: "row",
    alignItems: "center"
  },

  label: {
    fontSize: 22,
    fontWeight: '500',
    color: '#1f2937',
  },

  labelDate: {
    fontSize: 18,
    fontWeight: '500',
    color: '#9ca3af',
  }

});
