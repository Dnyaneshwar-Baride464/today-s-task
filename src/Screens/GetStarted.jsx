import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'


const GetStarted = () => {

    const BgImg = require('../Assets/getStartedImg.png')
    return (
        <View >
            <View style={styles.BgImgWrapper}>
                <Image source={BgImg} style={styles.BgImg} />

                <View style={styles.ImgTxt}>
                    <Text style={{fontSize: 34,Color: 'white'
                    }}>
                        You want Authentic, here you go!
                    </Text>
                </View>
            </View>
        </View>
    )
}

export default GetStarted

const styles = StyleSheet.create({
    BgImgWrapper: {
        height: 844,
        width: 390
    },
    BgImg: {
        height: 844,
        width: 390
    },
    ImgTxt: {
        position: 'absolute',
        marginTop: 482

    },





})