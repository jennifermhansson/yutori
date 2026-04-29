import db from "../../src/db";

const TEST_AUTH0_SUB = "auth0|69f0657b6d920cf2ef28d981";
const TEST_EMAIL = "kalle@test.se";

// helper: slumpa boolean | null
function randomBoolOrNull(probNull = 0.2) {
  if (Math.random() < probNull) return null;
  return Math.random() < 0.5;
}

// helper: slumpa number | null
function randomIntOrNull(min: number, max: number, probNull = 0.2) {
  if (Math.random() < probNull) return null;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function seed() {
  // 1. skapa / uppdatera user
  const [user] = await db`
    INSERT INTO users (auth0_sub, username, email)
    VALUES (${TEST_AUTH0_SUB}, ${"kalle"}, ${TEST_EMAIL})
    ON CONFLICT (auth0_sub)
    DO UPDATE SET
      email = EXCLUDED.email,
      username = EXCLUDED.username
    RETURNING id
  `;

  const userId = user.id;

  // 2. rensa gamla checkins (valfritt men bra i dev)
  await db`
    DELETE FROM daily_check_ins
    WHERE user_id = ${userId}
  `;

  // 3. skapa 30 dagar bakåt
  for (let i = 0; i < 30; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    await db`
      INSERT INTO daily_check_ins (
        user_id,
        check_in_date,
        sleep_hours,
        sleep_rating,

        did_walk,
        did_workout,
        did_reflection,
        did_one_important_task,
        did_one_chore,

        is_sick,
        has_hangover,
        has_insomnia,
        has_fatigue,
        has_headache,
        has_migraine,
        has_brainfog,
        has_cravings,

        feels_focused,
        feels_excited,
        feels_happy,
        feels_energetic,
        feels_inspired,
        feels_calm,
        feels_confident,
        feels_driven_motivated,
        feels_optimistic_uplifted,

        feels_anxious,
        feels_stressed,
        feels_unfocused,
        feels_tired,
        feels_numb,
        feels_drained,
        feels_irritable,
        feels_withdrawn_isolated,
        feels_self_critical,
        feels_guilty,
        feels_obsessive_thoughts
      )
      VALUES (
        ${userId},
        ${date.toISOString().slice(0, 10)},

        ${randomIntOrNull(4, 9)},
        ${randomIntOrNull(1, 5)},

        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},

        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},

        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},

        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()},
        ${randomBoolOrNull()}
      )
    `;
  }

  console.log("✅ Seeded kalle + 30 daily check-ins with nullable fields");
}

seed();
