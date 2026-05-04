import React from 'react';
import { View, Text, Button } from 'react-native';
import { useState } from 'react';

let like = 0;
function aumentar() {
  like++;
  console.log(like);
}

let deslike = 0;
function aumentar() {
  deslike++;
  console.log(deslike);
}

export default function App() {
  const [like, setLike] = useState(0);
  return (
    <View style={{ marginTop: 50 }}>
      <Text>like:{like} </Text>

      <Button 
        title = "aumentar"
        onPress = {() => setLike(like + 1)}
      />
    </View>
  );
}

export default function App() {
  const [deslike, setDeslike] = useState(0);
  return (
    <View style={{ marginTop: 50 }}>
      <Text>deslike:{deslike} </Text>

      <Button 
        title = "aumentar"
        onPress = {() => setDeslike(deslike + 1)}
      />
    </View>
  );
}

