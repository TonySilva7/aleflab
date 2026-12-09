import { InMemoryMistakesRepository } from "./InMemoryMistakesRepository";
import { describeMistakesRepositoryContract } from "./testing/mistakesRepositoryContract";

describeMistakesRepositoryContract(
  "InMemoryMistakesRepository",
  () => new InMemoryMistakesRepository(),
);
