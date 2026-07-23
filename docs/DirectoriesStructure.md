src/
├── modules/
│   ├── Explorator/
│   │   ├── Domain/
│   │   │   ├── entities/
│   │   │   │   ├── Explorator.entity.ts
│   │   │   │   └── Badge.entity.ts
│   │   │   ├── value-objects/
│   │   │   │   ├── XP.value-object.ts
│   │   │   │   └── Level.value-object.ts
│   │   │   └── interfaces/
│   │   │       └── repositories/
│   │   │           └── IExploratorRepository.interface.ts
│   │   ├── Infrastructure/
│   │   │   ├── repositories/
│   │   │   │   ├── PgExploratorRepository.ts
│   │   │   │   ├── JsonExploratorRepository.ts
│   │   │   │   └── XmlExploratorRepository.ts
│   │   │   └── mappers/
│   │   │       └── ExploratorMapper.ts
│   │   └── services/
│   │       └── ExploratorService.ts
│   │
│   ├── Quest/
│   │   ├── Domain/
│   │   │   ├── entities/
│   │   │   │   ├── Quest.entity.ts
│   │   │   │   └── Reward.entity.ts
│   │   │   └── interfaces/
│   │   │       └── repositories/
│   │   │           └── IQuestRepository.interface.ts
│   │   ├── Infrastructure/
│   │   │   ├── repositories/
│   │   │   │   ├── PgQuestRepository.ts
│   │   │   │   └── JsonQuestRepository.ts
│   │   │   └── data/
│   │   │       └── quests.data.ts
│   │   └── services/
│   │       └── QuestService.ts
│   │
│   ├── Professional/
│   │   ├── Domain/
│   │   │   ├── entities/
│   │   │   │   └── Professional.entity.ts
│   │   │   └── interfaces/
│   │   │       └── repositories/
│   │   │           └── IProfessionalRepository.interface.ts
│   │   ├── Infrastructure/
│   │   │   ├── repositories/
│   │   │   │   ├── PgProfessionalRepository.ts
│   │   │   │   └── JsonProfessionalRepository.ts
│   │   │   └── data/
│   │   │       └── professionals.data.ts
│   │   └── services/
│   │       └── ProfessionalService.ts
│   │
│   └── Quiz/
│       ├── Domain/
│       │   ├── entities/
│       │   │   ├── Quiz.entity.ts
│       │   │   └── Question.entity.ts
│       │   └── interfaces/
│       │       └── repositories/
│       │           └── IQuizRepository.interface.ts
│       ├── Infrastructure/
│       │   ├── repositories/
│       │   │   ├── PgQuizRepository.ts
│       │   │   └── JsonQuizRepository.ts
│       │   └── data/
│       │       └── quizzes.data.ts
│       └── services/
│           └── QuizService.ts
│
├── shared/
│   ├── Infrastructure/
│   │   ├── storage/
│   │   │   ├── adapters/
│   │   │   │   ├── IStorageAdapter.interface.ts
│   │   │   │   ├── SqlAdapter.abstract.ts
│   │   │   │   ├── FileAdapter.abstract.ts
│   │   │   │   ├── PgAdapter.ts
│   │   │   │   ├── MySqlAdapter.ts
│   │   │   │   ├── JsonFileAdapter.ts
│   │   │   │   └── XmlFileAdapter.ts
│   │   │   ├── factory/
│   │   │   │   └── StorageFactory.ts
│   │   │   ├── operations/
│   │   │   │   ├── StorageOperation.ts
│   │   │   │   └── OperationType.enum.ts
│   │   │   └── config/
│   │   │       └── DatabaseConfig.ts
│   │   ├── repositories/
│   │   │   └── BaseRepository.ts
│   │   └── di/
│   │       └── container.ts
│   │
│   └── Domain/
│       ├── interfaces/
│       │   ├── IRepository.interface.ts
│       │   └── IService.interface.ts
│       └── base/
│           └── BaseEntity.ts
│
└── main.ts