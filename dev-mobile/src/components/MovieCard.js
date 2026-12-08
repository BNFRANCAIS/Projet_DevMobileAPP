import {Image, Text, View} from "react-native"
import style from "../app/style/style";

export default function MovieCard ({title, image,description, tag }) {
    return (
        <View>
            <Image
            source = {{uri : image}} 
            style = {style.Image}/>

            <View style = {style.MovieCard}>
                <Text>{title}</Text>
                <Text>{tag}</Text>
                <Text>{description}</Text>


            </View>


        </View>
    );
}