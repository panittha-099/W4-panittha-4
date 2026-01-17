
import { View,Text,TextInput,TouchableOpacity,StyleSheet } from "react-native";
import { useState,useEffect } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function Home(){
    const [value,setValue] =useState("")
    const [animalName, setAinmalName]= useState("")


//เมื่อเปิดแอปฟังก์ชัน loadnimaa ทำงาน
     useEffect(() =>{
        loadAnimal()
     }, [])
  
  
    //สั่งให้บันทึก
  async function saveAnimal(){
        await AsyncStorage.setItem("animal", value)
        setAinmalName(value)
        setValue("")
    }

    //สั่งให้โหลด
    async function loadAnimal(){
      const a =  await AsyncStorage.getItem("animal")
      //setAinmalName(a!.toString())
      if(a === ""){
        setAinmalName("ยังไม่ได้บันทึกค่า")
      }else{
         setAinmalName
      }
    
    }

    //สั่งให้ลบ
     async function remaveAnimal(){
        await AsyncStorage.removeItem("animal")
        setAinmalName("")
     }

    return(
        <View style={myStyles.container}>
            {/*แสดงข้อความ*/}
            <Text>
                Animal : {animalName}
            </Text>

             {/*กรอกค่า*/}
            <TextInput style={myStyles.input} value={value} onChangeText={setValue}/>

              {/*ปุ่มบันทึก*/}
            <TouchableOpacity onPress={saveAnimal}>
                 <Text>บันทึก</Text>
            </TouchableOpacity>

              {/*ปุ่มลบ*/}
            <TouchableOpacity onPress={remaveAnimal}>
                 <Text>ลบ</Text>
            </TouchableOpacity>
        </View>
    )
}

const myStyles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    input:{
        borderWidth:1,
        width:"80%"
    }

})