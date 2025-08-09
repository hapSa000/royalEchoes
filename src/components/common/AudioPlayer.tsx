import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import useAudioPlayer from '../../hooks/useAudioPlayer';

const AudioPlayer: React.FC<{audioUrl: string}> = ({audioUrl}) => {
  const { isPlaying, togglePlay } = useAudioPlayer(audioUrl);

  return (
    <View>
      <TouchableOpacity onPress={togglePlay}>
        <Text>{isPlaying ? 'Pause' : 'Play'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AudioPlayer;
