import {Image, Text, View} from "react-native"
import style from "../app/style/style";

export default function MovieCard ({title, image,description, tag }) {
    return (
        <View style={style.carteCatalogue}>
            <Image
            source = {{uri : image}} 
            style = {style.Image}/>

            <View style = {style.MovieCard}>
                <Text style={style.Title}>{title}</Text>
                <Text style={style.texteAccent}>{tag}</Text>
                <Text style={style.texteSecondaire}>{description}</Text>
            </View>
        </View>
    );
}