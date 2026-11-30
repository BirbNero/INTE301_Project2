
import { Alert, Linking } from 'react-native';
import { supabase } from '@/lib/supabase';

export async function openPresentation(filePath: string) {
  try {
    const { data, error } = await supabase.storage
      .from('presentations')
      .createSignedUrl(filePath, 300);

    if (error) throw error;

    if (!data?.signedUrl) {
      throw new Error('Could not generate file link.');
    }

    await Linking.openURL(data.signedUrl);
  } catch (error) {
    console.error('OPEN FILE ERROR:', error);

    Alert.alert(
      'Unable to open file',
      'Something went wrong while opening this presentation.'
    );
  }
}
