import { Type } from '@/models/pokemonDetails.model';
import { getTypeColor } from '@/utils/utils';
import { StyleSheet, Text, View } from 'react-native';

const TypesContainer = ({ types }: { types: Type[] }) => {
  return (
    <View style={styles.typesContainer}>
      {types.map(typeInfo => (
        <View
          key={typeInfo.type.name}
          style={[
            styles.typeBadge,
            { backgroundColor: getTypeColor(typeInfo.type.name) },
          ]}
        >
          <Text style={styles.typeText}>{typeInfo.type.name}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  typesContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  typeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
});

export default TypesContainer;
