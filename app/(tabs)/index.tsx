import { useState } from "react";
import { Alert, Dimensions, Image, Text, View } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

export default function Home() {

  const [activeIndex, setActiveIndex] = useState(0);

  const banners = [
    {
      img: require("../../assets/images/img1.png"),
      title1: "AVALIAÇÃO",
      title2: "PROFESSORES E DISCIPLINAS",
      button: "Acessar"
    },
    {
      img: require("../../assets/images/img2.png"),
      title1: "UNDB GAME JAM",
      title2: "19 A 21 JULHO",
      button: "Saiba mais"
    },
    {
      img: require("../../assets/images/img3.png"),
      title1: "UNDB",
      title2: "CENTRO UNIVERSITÁRIO",
      button: "Ver mais"
    }
  ];

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
      
      <Carousel
        width={width - 40}
        height={220}
        data={banners}
        autoPlay
        loop
        onSnapToItem={(index) => setActiveIndex(index)}
        renderItem={({ item }) => (
          <View style={{
            width: "100%",
            height: "100%",
            flexDirection: "row",
            backgroundColor: "#7C3AED",
            borderRadius: 25,
            overflow: "hidden",
            padding: 15
          }}>

            {/* TEXTO */}
            <View style={{
              flex: 1,
              justifyContent: "center"
            }}>
              <Text style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: "bold",
                marginBottom: 5
              }}>
                {item.title1}
              </Text>

              <Text style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: "bold"
              }}>
                {item.title2}
              </Text>

              {/* BOTÃO */}
              <View style={{
                marginTop: 15,
                backgroundColor: "#22C55E",
                paddingVertical: 10,
                paddingHorizontal: 18,
                borderRadius: 25,
                alignSelf: "flex-start"
              }}>
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "bold"
                  }}
                  onPress={() => Alert.alert("Clicou!", item.button)}
                >
                  {item.button}
                </Text>
              </View>

            </View>

            {/* IMAGEM */}
            <View style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center"
            }}>
              <Image
                source={item.img}
                style={{
                  width: 160,
                  height: 160
                }}
                resizeMode="contain"
              />
            </View>

          </View>
        )}
      />

      {/* BOLINHAS */}
      <View style={{
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 12
      }}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={{
              width: activeIndex === index ? 12 : 8,
              height: 8,
              borderRadius: 4,
              margin: 4,
              backgroundColor: activeIndex === index ? "#7C3AED" : "#ccc"
            }}
          />
        ))}
      </View>

    </View>
  );
}