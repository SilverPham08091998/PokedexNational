// Navigation — Hook to navigate to PokemonDetail from any tab
// Encapsulates the nested navigator params shape so callers just pass pokemonId.
import { useCallback } from 'react';
import type { ParamListBase } from '@react-navigation/native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ScreenName } from './screenName';

/**
 * Navigate to PokemonDetail screen from any tab navigator.
 *
 * @param detailScreenName - The detail screen name registered in the current tab
 *   (e.g. ScreenName.HomePokemonDetail, ScreenName.RegionPokemonDetail, ScreenName.FavoritesPokemonDetail)
 *
 * Usage:
 * ```
 * const goToDetail = useNavigateToPokemonDetail(ScreenName.HomePokemonDetail);
 * goToDetail(25); // navigate to Pikachu
 * ```
 */
export function useNavigateToPokemonDetail(detailScreenName: string) {
  const navigation = useNavigation<NativeStackNavigationProp<ParamListBase>>();

  return useCallback(
    (pokemonId: number) => {
      navigation.navigate(detailScreenName, {
        screen: ScreenName.PokemonDetailMain,
        params: { pokemonId },
      });
    },
    [navigation, detailScreenName],
  );
}
