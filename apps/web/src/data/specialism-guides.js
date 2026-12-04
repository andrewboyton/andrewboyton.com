// Extended content for the ten /specialisms/:slug pages.
//
// General information (signs, how talking therapy helps, where else to get
// support) is paraphrased from NHS and Mind guidance; each page lists the pages
// it draws on in `sources`, which are shown on the page as further reading.
// Do not copy wording from those sites, and do not add claims about Andrew's
// practice here that are not stated elsewhere on the site.

const NHS_TALKING_THERAPIES = {
    label: 'NHS: Talking therapies for anxiety and depression',
    url: 'https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/nhs-talking-therapies/',
};
const NHS_COUNSELLING = {
    label: 'NHS: Counselling',
    url: 'https://www.nhs.uk/tests-and-treatments/counselling/',
};
const MIND_THERAPY = {
    label: 'Mind: Understanding therapy and counselling',
    url: 'https://www.mind.org.uk/information-support/drugs-and-treatments/talking-therapy-and-counselling/understanding-therapy-and-counselling/',
};

export const SPECIALISM_GUIDES = {
    anxiety: {
        hero: '/specialism-anxiety-hero.webp',
        heroAlt: 'A woman sits by a rain-streaked window holding a warm mug, looking out calmly',
        signsIntro:
            'Everyone feels anxious sometimes. It becomes a problem when the worry is hard to switch off and starts to shape your days. The NHS describes signs in the body, the mind and the way we live:',
        signs: [
            'a racing or pounding heart, feeling dizzy or light-headed, headaches, an upset stomach',
            'feeling tense, on edge or unable to relax, and finding it hard to sleep or concentrate',
            'worrying about the past or the future, or expecting the worst',
            'avoiding places, people or situations, and enjoying life less',
            'finding relationships harder to start or keep',
        ],
        therapyHelps: [
            'Talking therapy is usually the first thing the NHS recommends for ongoing anxiety, before medication. Mind notes that simply being listened to by someone who cares can bring real relief.',
            'In counselling we look at when your anxiety shows up, what it is linked to, and what you have started avoiding because of it. Understanding that pattern is often what loosens it.',
        ],
        therapyPoints: [
            'noticing anxious thoughts as thoughts, rather than facts',
            'understanding where the worry comes from and what it is trying to protect',
            'gently facing what you have been avoiding, at a pace that feels manageable',
            'finding calmer ways to settle your body when anxiety rises',
        ],
        otherSupport:
            'If you would prefer a structured course such as CBT, you can refer yourself to NHS Talking Therapies without seeing your GP. Some people use both.',
        sources: [
            { label: 'NHS: Generalised anxiety disorder (GAD)', url: 'https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder-gad/' },
            { label: 'NHS: Get help with anxiety, fear or panic', url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anxiety-fear-panic/' },
            { label: 'Mind: How to manage anxiety and worry', url: 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/anxiety-and-panic-attacks/self-care/' },
            NHS_TALKING_THERAPIES,
        ],
        faq: [
            { q: "When should I get help for anxiety?", a: "Everyone feels anxious sometimes. It becomes a problem when the worry is hard to switch off and starts to shape your days, for example affecting your sleep, concentration or relationships, or leading you to avoid places, people or situations." },
            { q: "Can counselling help with anxiety?", a: "Talking therapy is usually the first thing the NHS recommends for ongoing anxiety, before medication. In counselling we look at when your anxiety shows up, what it is linked to and what you have started avoiding, because understanding that pattern is often what loosens it." },
            { q: "Where can I get counselling for anxiety in Leamington Spa?", a: "Andrew Boyton offers counselling for anxiety in person at 19 Binswood Street, Leamington Spa, and online across the UK. Sessions are typically 60 minutes, and the first step is a free initial conversation: a 15-minute call, then a 30-minute session, with no obligation to continue." },
        ],
    },

    'identity-and-self-worth': {
        hero: '/specialism-identity-and-self-worth-hero.webp',
        heroAlt: 'A woman stands in a sunlit room looking at her reflection in a tall mirror',
        signsIntro:
            'Low self-esteem rarely announces itself. According to the NHS it often grows out of difficult experiences, other people\'s expectations, or impossibly high standards we set for ourselves. You might notice that you:',
        signs: [
            'hold back in social situations or keep yourself out of view',
            'stop trying new things, or avoid anything that might show you up',
            'feel like an impostor, even when things are going well',
            'measure your worth by achievement or by other people\'s approval',
            'speak to yourself far more harshly than you would to anyone else',
        ],
        therapyHelps: [
            'Avoiding challenges can feel safer in the short term, but the NHS points out that it tends to keep low self-esteem going. Counselling is one of the places where that cycle can be looked at kindly and changed.',
            'Both the NHS and Mind list low self-esteem among the difficult feelings talking therapy can help with. The aim is not a set of affirmations, but a steadier sense of who you are.',
        ],
        therapyPoints: [
            'tracing where your beliefs about yourself were formed',
            'noticing the inner critic, and learning to answer it',
            'separating your worth from what you do or how others react',
            'trying things you have avoided, with support',
        ],
        sources: [
            { label: 'NHS: Raising low self-esteem', url: 'https://www.nhs.uk/mental-health/self-help/tips-and-support/raise-low-self-esteem/' },
            NHS_COUNSELLING,
            MIND_THERAPY,
        ],
        faq: [
            { q: "What causes low self-esteem?", a: "According to the NHS, low self-esteem often grows out of difficult experiences, other people's expectations, or impossibly high standards we set for ourselves." },
            { q: "How can counselling help with self-worth?", a: "Avoiding challenges can feel safer but tends to keep low self-esteem going. Counselling is a place where that cycle can be looked at kindly and changed. The aim is not a set of affirmations, but a steadier sense of who you are." },
            { q: "Where can I get counselling for low self-esteem in Leamington Spa?", a: "Andrew Boyton offers counselling for low self-esteem in person at 19 Binswood Street, Leamington Spa, and online across the UK. Sessions are typically 60 minutes, and the first step is a free initial conversation: a 15-minute call, then a 30-minute session, with no obligation to continue." },
        ],
    },

    'addiction-and-recovery': {
        hero: '/specialism-addiction-and-recovery-hero.webp',
        heroAlt: 'A person walks along a quiet riverside path at sunrise as the mist lifts',
        signsIntro:
            'The NHS defines addiction as losing control over doing, taking or using something to the point where it could harm you. It is most often linked with alcohol, drugs, gambling and smoking, but it can also involve work, the internet or shopping. Signs include:',
        signs: [
            'trying to cut down or stop, and finding you cannot',
            'carrying on even though it is affecting your health, money, work or relationships',
            'using it to cope with stress, pain or difficult feelings',
        ],
        therapyHelps: [
            'The NHS describes addiction as a treatable condition, and Mind lists struggles with alcohol and drugs among the things talking therapy can help with.',
            'Counselling sits alongside practical and medical support rather than replacing it. Its part is to understand what the addiction has been doing for you, so that recovery has something steadier to stand on.',
        ],
        therapyPoints: [
            'exploring the feelings the habit has been soothing or holding at bay',
            'working with shame, which so often keeps people stuck',
            'recognising triggers and planning for difficult moments',
            'rebuilding relationships and a life worth staying well for',
        ],
        safetyNote:
            'If you are physically dependent on alcohol, stopping suddenly can be dangerous. Speak to your GP or a local alcohol service before you stop, so it can be done safely.',
        otherSupport:
            'Your GP can refer you to local drug and alcohol services, or you can contact them directly. Counselling can run alongside that support.',
        sources: [
            { label: 'NHS: Addiction: what is it?', url: 'https://www.nhs.uk/live-well/addiction-support/addiction-what-is-it/' },
            { label: 'NHS: Alcohol-use disorder', url: 'https://www.nhs.uk/conditions/alcohol-use-disorder/' },
            MIND_THERAPY,
        ],
        faq: [
            { q: "Is addiction only about drugs and alcohol?", a: "No. The NHS defines addiction as losing control over doing, taking or using something to the point where it could harm you. It is most often linked with alcohol, drugs, gambling and smoking, but it can also involve work, the internet or shopping." },
            { q: "Can counselling help with addiction?", a: "Counselling sits alongside practical and medical support rather than replacing it. Its part is to understand what the addiction has been doing for you, working with compassion rather than shame, so that recovery has something steadier to stand on." },
            { q: "Is it safe to stop drinking suddenly?", a: "If you are physically dependent on alcohol, stopping suddenly can be dangerous. Speak to your GP or a local alcohol service before you stop, so it can be done safely." },
        ],
    },

    'abuse-and-coercive-dynamics': {
        hero: '/specialism-abuse-and-coercive-dynamics-hero.webp',
        heroAlt: 'Soft daylight falls through an open front door into a calm hallway',
        signsIntro:
            'Abuse is not always physical. The NHS describes domestic abuse as including physical, emotional and sexual abuse between partners, ex-partners or family members, and says it can happen to anyone. It also includes financial abuse and coercive control, which is a pattern rather than a single incident. It can look like someone who:',
        signs: [
            'puts you down, humiliates you or blames you for their behaviour',
            'checks your phone, messages or movements',
            'controls your money or what you can buy',
            'cuts you off from friends and family',
            'leaves you doubting your own memory or judgement',
        ],
        therapyHelps: [
            'If you are still in an abusive situation, your safety comes first, and specialist services are the right starting point. Counselling is not a substitute for a safety plan.',
            'Once you are safer, counselling can help you make sense of what happened, without pressure to tell it in any particular way. The effects of coercive control often last long after the relationship ends.',
        ],
        therapyPoints: [
            'naming what happened, at your own pace',
            'rebuilding trust in your own perceptions and judgement',
            'setting and holding boundaries in new relationships',
            'working with the anxiety, shame or numbness that can follow abuse',
        ],
        otherSupport:
            'Couples counselling is not usually advised where abuse is happening in the relationship; individual support and specialist services come first.',
        helplines: [
            { label: 'In an emergency, call 999. If you cannot speak, press 55 when asked.' },
            { label: 'National Domestic Abuse Helpline (24 hours, free): 0808 2000 247', href: 'tel:08082000247' },
            { label: 'Men\'s Advice Line: 0808 801 0327', href: 'tel:08088010327' },
        ],
        sources: [
            { label: 'NHS: Getting help for domestic violence and abuse', url: 'https://www.nhs.uk/live-well/getting-help-for-domestic-violence/' },
            { label: 'Mind: Support for abuse', url: 'https://www.mind.org.uk/information-support/guides-to-support-and-services/abuse/about-this-resource' },
        ],
        faq: [
            { q: "What is coercive control?", a: "Coercive control is a pattern rather than a single incident. It can include putting you down, checking your phone or movements, controlling your money, cutting you off from friends and family, and leaving you doubting your own memory or judgement." },
            { q: "Can counselling help after an abusive relationship?", a: "Once you are safer, counselling can help you make sense of what happened, rebuild trust in your own judgement and set boundaries in new relationships. If you are still in an abusive situation, your safety comes first and specialist services are the right starting point." },
            { q: "Is couples counselling suitable if there is abuse in the relationship?", a: "Couples counselling is not usually advised where abuse is happening in the relationship; individual support and specialist services come first. The National Domestic Abuse Helpline is free and open 24 hours on 0808 2000 247." },
        ],
    },

    'grief-and-loss': {
        hero: '/specialism-grief-and-loss-hero.webp',
        heroAlt: 'An empty wooden bench in an autumn garden, a folded scarf resting on the seat',
        signsIntro:
            'Grief is the natural response to losing someone or something important, and there is no right way to do it. The NHS lists some of the ways it can show up:',
        signs: [
            'shock or numbness, often at first, as if you are in a daze',
            'deep sadness and crying that can arrive in waves',
            'tiredness and exhaustion',
            'anger, at the person, at others or at the situation',
            'guilt about things said or unsaid, or about feeling angry',
        ],
        therapyHelps: [
            'Grief does not only follow a death. It can come with the end of a relationship, a diagnosis, a miscarriage, a job or the future you had pictured.',
            'The NHS includes bereavement among the life events counselling can help people cope with. Counselling gives grief room, especially when the people around you expect you to have moved on.',
        ],
        therapyPoints: [
            'space to feel the loss fully, without hurrying',
            'making sense of complicated feelings such as anger, relief or guilt',
            'finding ways to keep a connection with what you have lost',
            'slowly rebuilding a life that has room for the loss',
        ],
        helplines: [
            { label: 'Cruse Bereavement Support helpline: 0808 808 1677', href: 'tel:08088081677' },
        ],
        sources: [
            { label: 'NHS: Grief after bereavement or loss', url: 'https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/grief-bereavement-loss/' },
            { label: 'Mind: Bereavement and grief', url: 'https://www.mind.org.uk/information-support/guides-to-support-and-services/bereavement/' },
            NHS_COUNSELLING,
        ],
        faq: [
            { q: "Is grief only about someone dying?", a: "No. Grief can also follow the end of a relationship, a diagnosis, a miscarriage, the loss of a job or the future you had pictured." },
            { q: "Is what I am feeling after a loss normal?", a: "There is no right way to grieve. The NHS lists shock or numbness, deep sadness that comes in waves, tiredness, anger and guilt among the common ways grief shows up." },
            { q: "Can counselling help with grief?", a: "The NHS includes bereavement among the life events counselling can help people cope with. Counselling gives grief room without hurry, especially when the people around you expect you to have moved on." },
        ],
    },

    'trauma-and-post-traumatic-growth': {
        hero: '/specialism-trauma-and-post-traumatic-growth-hero.webp',
        heroAlt: 'A small green plant grows from a crack in an old stone wall in morning light',
        signsIntro:
            'After a frightening or distressing experience, upsetting thoughts are normal and often ease within weeks. When they do not, the NHS describes signs of post-traumatic stress that can include:',
        signs: [
            'flashbacks, nightmares or intrusive images of what happened',
            'avoiding people, places or reminders of the event',
            'feeling on edge, watchful for danger, or easily startled',
            'trouble sleeping or concentrating',
            'feeling numb or disconnected, or carrying intense guilt or shame',
            'finding it hard to trust others or stay close to people',
        ],
        therapyHelps: [
            'The NHS is clear that trauma can be treated successfully, even many years after the event. It is never too late to get help.',
            'Mind describes how trauma can affect your sense of who you are, not only your memories. Counselling works with both, gently and at a pace your system can manage.',
        ],
        therapyPoints: [
            'building enough safety in the room to approach what happened',
            'understanding your body\'s reactions as survival responses, not failings',
            'processing memories so they no longer run the present',
            'moving, over time, towards meaning and post-traumatic growth',
        ],
        otherSupport:
            'The NHS recommends trauma-focused CBT and EMDR for post-traumatic stress disorder. You can refer yourself to NHS Talking Therapies, or ask your GP. If symptoms are still troubling you about four weeks after an event, the NHS advises seeing your GP.',
        sources: [
            { label: 'NHS: PTSD (post-traumatic stress disorder)', url: 'https://www.nhs.uk/mental-health/conditions/ptsd-post-traumatic-stress-disorder/' },
            { label: 'Mind: Understanding the effects of trauma', url: 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/trauma/effects-of-trauma/' },
            { label: 'Mind: How to cope with trauma', url: 'https://www.mind.org.uk/information-support/types-of-mental-health-problems/trauma/coping-with-trauma/' },
            NHS_TALKING_THERAPIES,
        ],
        faq: [
            { q: "Is it too late to get help for trauma?", a: "No. The NHS is clear that trauma can be treated successfully, even many years after the event." },
            { q: "What are the signs of post-traumatic stress?", a: "They can include flashbacks or nightmares, avoiding reminders of what happened, feeling on edge or easily startled, trouble sleeping or concentrating, and feeling numb, guilty or disconnected. If symptoms are still troubling you about four weeks after an event, the NHS advises seeing your GP." },
            { q: "What does the NHS recommend for PTSD?", a: "The NHS recommends trauma-focused CBT and EMDR for post-traumatic stress disorder. You can refer yourself to NHS Talking Therapies, or ask your GP." },
        ],
    },

    'leadership-and-organisational-culture': {
        hero: '/specialism-leadership-and-organisational-culture-hero.webp',
        heroAlt: 'An empty office at dusk, a chair turned towards a wide window over a town',
        signsIntro:
            'Mind points out that work can be good for us, giving structure, identity and connection. It can also be a major source of strain, especially when you carry responsibility for others. You might notice:',
        signs: [
            'pressure that follows you home and into your sleep',
            'feeling isolated in a leadership role, with nowhere to put your own doubts',
            'difficult working relationships that keep repeating',
            'struggling to say no, delegate or take a break',
            'losing touch with why the work mattered to you',
        ],
        therapyHelps: [
            'The NHS lists work-related stress among the difficult life events counselling can help with. Individual counselling offers a confidential place, away from the organisation, to think about how work is affecting you.',
        ],
        therapyPoints: [
            'reflecting on patterns in your working relationships',
            'understanding how your own history shows up in how you lead',
            'setting boundaries that protect your wellbeing',
            'making clearer choices about what you want from work',
        ],
        otherSupport:
            'Mind suggests talking to your manager or HR if work is affecting your mental health, and using a Wellness Action Plan to agree what helps.',
        organisationLink: {
            text: 'Looking for support for a leadership team or a whole organisation? See',
            label: 'Resilience Recovery: Leadership & Organisational Culture',
            url: 'https://resiliencerecovery.co.uk/services/leadership-and-culture',
        },
        sources: [
            { label: 'Mind: How to cope with stress at work', url: 'https://www.mind.org.uk/information-support/tips-for-everyday-living/how-to-be-mentally-healthy-at-work/work-and-stress/' },
            { label: 'Mind: Getting support at work', url: 'https://www.mind.org.uk/information-support/tips-for-everyday-living/how-to-be-mentally-healthy-at-work/getting-support-at-work/' },
            NHS_COUNSELLING,
        ],
        faq: [
            { q: "Can counselling help with work-related stress?", a: "Yes. The NHS lists work-related stress among the difficult life events counselling can help with. Individual counselling offers a confidential place, away from the organisation, to think about how work is affecting you." },
            { q: "What can I work on in counselling as a leader?", a: "Patterns in your working relationships, how your own history shows up in how you lead, boundaries that protect your wellbeing, and clearer choices about what you want from work." },
            { q: "Where can I get counselling for work-related stress in Leamington Spa?", a: "Andrew Boyton offers counselling for work-related stress in person at 19 Binswood Street, Leamington Spa, and online across the UK. Sessions are typically 60 minutes, and the first step is a free initial conversation: a 15-minute call, then a 30-minute session, with no obligation to continue." },
        ],
    },

    'psychological-safety': {
        hero: '/specialism-psychological-safety-hero.webp',
        heroAlt: 'Two armchairs turned towards each other around a low table with two cups',
        signsIntro:
            'When you do not feel safe to speak, you learn to stay quiet, say what others want to hear, or keep your real thoughts to yourself. Over time this can affect your confidence, relationships and wellbeing. You might notice that you:',
        signs: [
            'rehearse what you will say and replay conversations afterwards',
            'avoid raising problems or mistakes for fear of the reaction',
            'feel unheard, dismissed or on edge with certain people',
            'find it hard to trust a team, a manager or a partner',
        ],
        therapyHelps: [
            'Counselling is itself a space built on safety: confidential, unhurried and without judgement. Experiencing that can make it easier to understand what has been missing elsewhere.',
            'Mind lists relationship problems and difficult emotions such as fear and worry among the things therapy can help with.',
        ],
        therapyPoints: [
            'exploring experiences that have taught you it is not safe to speak',
            'noticing how you protect yourself in conversations',
            'practising saying what you think and need',
            'thinking through how to raise concerns at work or at home',
        ],
        otherSupport:
            'If the difficulty is at work, Mind\'s guidance on talking to your manager and asking for changes may help alongside counselling.',
        organisationLink: {
            text: 'Looking for support for a team or a whole organisation? See',
            label: 'Resilience Recovery: Psychological Safety',
            url: 'https://resiliencerecovery.co.uk/services/psychological-safety',
        },
        sources: [
            MIND_THERAPY,
            { label: 'Mind: Getting support at work', url: 'https://www.mind.org.uk/information-support/tips-for-everyday-living/how-to-be-mentally-healthy-at-work/getting-support-at-work/' },
        ],
        faq: [
            { q: "What is psychological safety?", a: "Psychological safety is the sense that it is possible to speak openly without fear of humiliation or reprisal." },
            { q: "What are the signs that I don't feel psychologically safe?", a: "You might rehearse what you will say and replay conversations afterwards, avoid raising problems or mistakes for fear of the reaction, feel unheard or on edge with certain people, or find it hard to trust a team, a manager or a partner." },
            { q: "How can counselling help with psychological safety?", a: "Counselling is itself a space built on safety: confidential, unhurried and without judgement. We can explore experiences that have taught you it is not safe to speak, and practise saying what you think and need." },
        ],
    },

    'personal-and-professional-transitions': {
        hero: '/specialism-personal-and-professional-transitions-hero.webp',
        heroAlt: 'Packed cardboard boxes and a pot plant beside an open doorway in an empty sunlit room',
        signsIntro:
            'Mind lists major life changes, such as becoming a parent or retiring, and difficult events such as losing a job, among the things therapy can help with. Even welcome change can bring:',
        signs: [
            'a sense of loss for what you are leaving behind',
            'uncertainty about who you are now',
            'anxiety about getting the next step wrong',
            'feeling flat or unsettled when you expected to feel relieved',
        ],
        therapyHelps: [
            'The NHS includes relationship breakdown and work-related stress among the life events counselling can help with. Transitions often bring both.',
            'Counselling gives you room to think about the change as a whole: what it means, what it has cost, and what you want from what comes next.',
        ],
        therapyPoints: [
            'making sense of what is ending, and grieving it where needed',
            'reconnecting with your values before big decisions',
            'managing the anxiety of not knowing',
            'growing into the next chapter rather than just enduring it',
        ],
        otherSupport:
            'The NHS\'s five steps to mental wellbeing (connecting with others, being active, learning, giving and paying attention to the present) can be a useful anchor during change.',
        sources: [
            MIND_THERAPY,
            NHS_COUNSELLING,
            { label: 'NHS: 5 steps to mental wellbeing', url: 'https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing/' },
        ],
        faq: [
            { q: "Why can even positive change feel hard?", a: "Even welcome change, such as a new role or becoming a parent, can bring a sense of loss for what you are leaving behind, uncertainty about who you are now, anxiety about getting the next step wrong, or feeling flat when you expected to feel relieved." },
            { q: "Can counselling help with a major life change?", a: "Mind lists major life changes, such as becoming a parent or retiring, and difficult events such as losing a job, among the things therapy can help with. Counselling gives you room to think about what the change means, what it has cost, and what you want from what comes next." },
            { q: "Where can I get counselling for life and career transitions in Leamington Spa?", a: "Andrew Boyton offers counselling for life and career transitions in person at 19 Binswood Street, Leamington Spa, and online across the UK. Sessions are typically 60 minutes, and the first step is a free initial conversation: a 15-minute call, then a 30-minute session, with no obligation to continue." },
        ],
    },

    'neurodivergence-autism-adhd': {
        hero: '/specialism-neurodivergence-autism-adhd-hero.webp',
        heroAlt: 'A calm desk by a window with headphones, an open notebook and a cup of tea',
        signsIntro:
            'The NHS describes autism as a different way the brain works rather than an illness, and ADHD as a condition that affects focus, energy and impulsiveness. It also notes that many autistic adults learn to hide their differences, which it calls masking, and that this can make everyday life exhausting. You might recognise:',
        signs: [
            'finding social situations draining, or hard to read',
            'needing routine, and feeling distressed when plans change',
            'sensitivity to noise, light or busy places',
            'being easily distracted or forgetful, and finding it hard to organise time or finish tasks',
            'restlessness, impulsiveness or difficulty winding down',
            'years of feeling different without knowing why',
        ],
        therapyHelps: [
            'You do not need a diagnosis to come to counselling. Some people come while waiting for an assessment, some after diagnosis, and some simply because they recognise themselves here.',
            'The work is neurodiversity-affirming. It is about understanding how your mind works and building a life that fits it, not about trying to make you more like everyone else.',
        ],
        therapyPoints: [
            'making sense of your history in the light of neurodivergence',
            'recognising when masking is costing you, and where you can drop it',
            'communicating your needs and setting boundaries',
            'working with the anxiety, burnout or low self-worth that often come with it',
        ],
        otherSupport:
            'If you think you may be autistic or have ADHD, the NHS advises speaking to your GP about an assessment.',
        sources: [
            { label: 'NHS: Signs of autism in adults', url: 'https://www.nhs.uk/conditions/autism/signs-in-adults/' },
            { label: 'NHS: ADHD in adults', url: 'https://www.nhs.uk/conditions/adhd-adults/' },
        ],
        faq: [
            { q: "Do I need an autism or ADHD diagnosis to have counselling?", a: "No. Some people come while waiting for an assessment, some after diagnosis, and some simply because they recognise themselves in the description." },
            { q: "Will counselling try to change who I am?", a: "No. The work is neurodiversity-affirming: it is about understanding how your mind works and building a life that fits it, not about trying to make you more like everyone else." },
            { q: "Is there an autism and ADHD group in Leamington Spa?", a: "Yes. The Autism, ADHD and Anxiety Group meets every Wednesday, 7–9pm, at 19 Binswood Street, Leamington Spa. It costs £50 per two-hour session, in person." },
        ],
    },
};
