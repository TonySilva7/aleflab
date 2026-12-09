import { InMemoryProgressRepository } from "./InMemoryProgressRepository";
import { describeProgressRepositoryContract } from "./testing/progressRepositoryContract";

describeProgressRepositoryContract("InMemoryProgressRepository", () => {
  return new InMemoryProgressRepository();
});
