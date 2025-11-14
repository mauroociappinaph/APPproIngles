import { Lesson } from '../../../../types';

export const lesson03: Lesson = {
    title: "Digital Cinema & Media Forensics",
    grammar: {
        title: "Describing Scenes & Compliance Language",
        explanation: "This field requires two distinct language styles. For forensic analysis, use objective, precise, and often passive language to report findings ('The video's metadata was altered'). For compliance, use formal, legalistic language of obligation ('The material MUST NOT be used without a license').",
        examples: [
            "Forensic analysis shows the asset **was manipulated** post-production.",
            "The CGI elements **are inconsistent with** the lighting of the original scene.",
            "In accordance with the license, derivative works **are not permitted**.",
            "The use of this footage **violates** the terms of the copyright agreement."
        ],
        interactiveExercise: {
            type: 'fill-in-the-blank',
            question: "Which word means 'to break a rule or agreement'?",
            options: ["fulfills", "violates", "complies"],
            answer: "violates"
        }
    },
    vocabulary: [
        { item: "deepfake", explanation: "Synthetic media in which a person in an existing image or video is replaced with someone else's likeness using AI. (Pronunciation: Stress on the first word, 'DEEP').", example: "The security team is using forensic tools to detect deepfakes.", pronunciation: "/ˈdiːpfeɪk/" },
        { item: "CGI (Computer-Generated Imagery)", explanation: "The application of computer graphics to create or contribute to images in art, printed media, video games, films, etc.", example: "The visual effects in the movie were created using advanced CGI." },
        { item: "visual effects (VFX)", explanation: "The process by which imagery is created or manipulated outside the context of a live action shot in filmmaking.", example: "He works as a visual effects supervisor for a major studio." },
        { item: "rights", explanation: "The legal or moral authority to have or do something; in this context, intellectual property rights.", example: "We need to secure the distribution rights for this material." },
        { item: "compliance", explanation: "The action of obeying a rule, such as a law, standard, or copyright agreement. (Pronunciation: Stress on the 'PLI' syllable).", example: "Our legal team ensures compliance with all media licenses.", pronunciation: "/kəmˈplaɪəns/" },
        { item: "forensics", explanation: "Scientific tests or techniques used in connection with the detection of crime; here, applied to digital media. (Pronunciation: Stress on the 'REN' syllable).", example: "Digital forensics can determine if a video has been tampered with.", pronunciation: "/fəˈrɛnsɪks/" },
        { item: "watermarking", explanation: "The process of embedding a digital signal or pattern into media as a way to track copyright ownership.", example: "The video stream includes an invisible digital watermark for forensic tracking." },
        { item: "provenance", explanation: "The origin or the history of the ownership of a valued object; in media, the history of a digital asset. (Pronunciation: Stress on the 'PROV' syllable).", example: "Blockchain can be used to establish a clear provenance for digital art.", pronunciation: "/ˈprɒvənəns/" },
    ],
    scenario: "You are a media forensics expert. Analyze a piece of digital media for signs of manipulation (e.g., a potential deepfake) and prepare a compliance report for a major film studio's legal department, addressing potential copyright issues.",
    speaking: "Our forensic analysis of the asset reveals temporal inconsistencies in the video compression, which strongly suggests it's a deepfake. Furthermore, its use in this context is a compliance violation, as the original material's rights were not secured.",
    speakingPracticeMode: 'feedback',
    phrasalVerbs: [
        { item: "break down", explanation: "To analyze something in detail.", example: "We need to break down the video frame by frame." },
        { item: "stand up (in court)", explanation: "To be considered valid or credible, especially as evidence.", example: "Will our forensic evidence stand up in court?" }
    ],
    compoundWords: [
        { item: "intellectual property (IP)", explanation: "Creations of the mind, such as inventions, literary and artistic works, designs, and symbols, for which one has rights.", example: "This film is the studio's most valuable intellectual property." },
        { item: "chain of custody", explanation: "(Recycled) The chronological documentation showing control and transfer of evidence, crucial for forensics.", example: "We maintained a strict chain of custody for the digital file from acquisition to analysis." }
    ],
    didYouKnow: "Digital watermarking is a key technique in media forensics. An invisible, unique pattern can be embedded into a video file. If that file is leaked, the watermark can be extracted to prove exactly which copy was leaked and who was responsible.",
    functionalChunks: {
        title: "Functional Chunks: Presenting Forensic & Compliance Findings",
        chunks: [
            { chunk: "The evidence indicates that...", usage: "To present a finding from your analysis." },
            { chunk: "This is inconsistent with the expected [metadata/compression/etc.].", usage: "To point out a technical discrepancy that suggests manipulation." },
            { chunk: "Our analysis concludes with high confidence that...", usage: "To state your final, expert conclusion." },
            { chunk: "This constitutes a breach of section [X] of the agreement.", usage: "To formally state a compliance or copyright violation." },
            { chunk: "In accordance with copyright law...", usage: "To frame your argument within a legal context." }
        ]
    }
};
