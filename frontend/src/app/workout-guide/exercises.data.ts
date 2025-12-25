export interface Exercise {
  name: string;
  muscle: string;
  category: string;
  videoId: string;
  mistakes: string;
  tips: string;
  guide: string;
}

export const exercises: Exercise[] = [
  {
    name: 'Squats',
    muscle: 'Legs & Glutes',
    category: 'Strength Training',
    videoId: 'aclHkVaku9U',
    mistakes: 'Knees going inward; rounding the lower back',
    tips: 'Keep chest up, push through heels, track knees over toes',
    guide: `
<h3>How to Perform Squats</h3>
<p>Stand with feet shoulder-width apart, toes slightly turned out. Bend at the hips and knees, lowering your body as if sitting back into a chair. Go down until your thighs are parallel to the floor (or comfortable depth), then push through your heels to stand back up.</p>
<h4>Muscles Worked</h4>
<ul>
  <li>Quadriceps</li>
  <li>Glutes</li>
  <li>Hamstrings</li>
  <li>Core (stabilization)</li>
</ul>
<h4>Common Mistakes</h4>
<ul>
  <li>Knees collapsing inward</li>
  <li>Rounding the back</li>
  <li>Rising onto toes</li>
</ul>
<h4>Safety Tips</h4>
<ul>
  <li>Maintain a neutral spine.</li>
  <li>Use a controlled tempo.</li>
  <li>Stop if you feel sharp knee or back pain.</li>
</ul>
`
  },
  {
    name: 'Push-ups',
    muscle: 'Chest & Triceps',
    category: 'Strength Training',
    videoId: 'IODxDxX7oi4',
    mistakes: 'Sagging hips; flared elbows',
    tips: 'Keep body in straight line, drive through palms',
    guide: `
<h3>How to Perform Push-ups</h3>
<p>Start in a high plank with hands under shoulders. Lower your body by bending the elbows until your chest nearly touches the floor, then press up to full arm extension. Keep a straight line from head to heels.</p>
<h4>Muscles Worked</h4>
<ul>
  <li>Pectorals (chest)</li>
  <li>Triceps</li>
  <li>Anterior deltoids</li>
  <li>Core (stabilization)</li>
</ul>
<h4>Common Mistakes</h4>
<ul>
  <li>Hips sagging or piking</li>
  <li>Elbows flaring too wide</li>
</ul>
<h4>Safety Tips</h4>
<ul>
  <li>Keep core engaged to protect lower back.</li>
  <li>Modify to knees if full push-ups are too challenging.</li>
</ul>
`
  },
  {
    name: 'Sun Salutation',
    muscle: 'Full Body & Flexibility',
    category: 'Yoga & Stretching',
    videoId: 'VaoV1PrYft4',
    mistakes: 'Rushing through sequence',
    tips: 'Move with breath and hold poses briefly',
    guide: `
<h3>How to Perform Sun Salutation</h3>
<p>Sun Salutation is a flowing sequence of yoga postures linked with the breath. Start standing, reach arms overhead on an inhale, fold forward on an exhale, step back into plank, lower into chaturanga, lift into upward-facing dog, move to downward-facing dog, then step forward and rise back up.</p>
<h4>Muscles Worked</h4>
<ul>
  <li>Shoulders</li>
  <li>Core</li>
  <li>Legs (stretching)</li>
</ul>
<h4>Common Mistakes</h4>
<ul>
  <li>Holding breath</li>
  <li>Hurrying through transitions</li>
</ul>
<h4>Safety Tips</h4>
<ul>
  <li>Move slowly and breathe with each movement.</li>
  <li>Skip backbends if you have lower-back issues.</li>
</ul>
`
  },
  {
    name: 'Jumping Jacks',
    muscle: 'Cardio & Legs',
    category: 'Cardio',
    videoId: '2W4ZNSwoW_4',
    mistakes: 'Landing hard on heels',
    tips: 'Land softly, keep knees slightly bent',
    guide: `
<h3>How to Perform Jumping Jacks</h3>
<p>From standing position, jump your feet wide while bringing arms overhead, then return to standing by jumping the feet together and lowering the arms. Keep a light, springy landing.</p>
<h4>Muscles Worked</h4>
<ul>
  <li>Calves</li>
  <li>Quadriceps</li>
  <li>Shoulders (deltoids)</li>
</ul>
<h4>Common Mistakes</h4>
<ul>
  <li>Landing with locked knees</li>
  <li>Overextending arms leading to shoulder strain</li>
</ul>
<h4>Safety Tips</h4>
<ul>
  <li>Land softly and use proper shoes on hard surfaces.</li>
</ul>
`
  },
  {
    name: 'Bodyweight Glute Bridge',
    muscle: 'Glutes & Hamstrings',
    category: 'Home Workouts',
    videoId: 'wPM8icPu6H8',
    mistakes: 'Pushing through lower back instead of glutes',
    tips: 'Squeeze glutes at top and keep knees hip-width',
    guide: `
<h3>How to Perform Glute Bridge</h3>
<p>Lie on your back with knees bent and feet flat. Drive through your heels to lift hips until knees, hips and shoulders form a straight line. Squeeze glutes at the top, then lower with control.</p>
<h4>Muscles Worked</h4>
<ul>
  <li>Gluteus maximus</li>
  <li>Hamstrings</li>
  <li>Core stabilizers</li>
</ul>
<h4>Common Mistakes</h4>
<ul>
  <li>Overextending the lower back</li>
</ul>
<h4>Safety Tips</h4>
<ul>
  <li>Focus on glute contraction; keep movements slow.</li>
</ul>
`
  }
];
