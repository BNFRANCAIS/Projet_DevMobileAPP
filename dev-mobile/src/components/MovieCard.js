import {Image, Text, View} from "react-native"

export default function MovieCard ({title, image,description, tag }) {
    return (
        <View>
            <Image
            source = {{uri : image}} 
            style = {{width: 60, height:90, marginRight: 12}}/>

            <View style = {{flex:1}}>
                <Text>{title}</Text>
                <Text>{tag}</Text>
                <Text>{description}</Text>


            </View>


        </View>
    );
}