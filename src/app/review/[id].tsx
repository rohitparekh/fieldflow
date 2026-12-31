import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useStore } from '../../lib/store';
import { Button, Field, Screen, ui } from '../../lib/ui';

export default function Review() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user, jobs, rateJob } = useStore();
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const job = jobs.find((j) => j.id === id && j.customerId === user?.id);
  if (!job) return null;

  return (
    <Screen>
      <Text style={ui.heading}>How was the service?</Text>
      <Text style={ui.muted}>{job.title}</Text>
      <View style={[ui.line, { justifyContent: 'center' }]}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Pressable key={star} accessibilityRole="button" accessibilityLabel={`${star} stars`} onPress={() => setRating(star)}>
            <Ionicons name={star <= rating ? 'star' : 'star-outline'} size={44} color="#F59E0B" />
          </Pressable>
        ))}
      </View>
      <Field label="Comments (optional)" multiline value={review} onChangeText={setReview} placeholder="What went well?" />
      <Button title="Send rating" disabled={!rating} onPress={() => { rateJob(job.id, rating, review.trim()); router.back(); }} />
    </Screen>
  );
}
