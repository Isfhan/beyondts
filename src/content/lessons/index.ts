import type { Lesson } from "./types";
import { whyGoAndRust } from "./why-go-and-rust";
import { languageDifferences } from "./language-differences";
import { firstProgram } from "./first-program";
import { variablesAndConstants } from "./variables-and-constants";
import { typesAndTypeSystems } from "./types-and-type-systems";
import { functionsAndReturnValues } from "./functions-and-return-values";
import { conditionsAndLoops } from "./conditions-and-loops";
import { arraysSlicesVectors } from "./arrays-slices-vectors";
import { mapsAndHashMaps } from "./maps-and-hash-maps";
import { methodsAndComposition } from "./methods-and-composition";
import { interfacesInTypeScriptAndGo } from "./interfaces-in-typescript-and-go";
import { generics } from "./generics";
import { errorHandling } from "./error-handling";
import { pointersAndReferences } from "./pointers-and-references";
import { mutability } from "./mutability";
import { memoryManagement } from "./memory-management";
import { iteratorsAndClosures } from "./iterators-and-closures";
import { objectsStructsEnums } from "./objects-structs-enums";
import { traitsInRust } from "./traits-in-rust";
import { optionNullOptional } from "./option-null-optional";
import { ownershipAndBorrowing } from "./ownership-and-borrowing";
import { readingAndWritingFiles } from "./reading-and-writing-files";
import { jsonSerialization } from "./json-serialization";
import { databaseConnections } from "./database-connections";
import { asyncProgramming } from "./async-programming";
import { goroutinesAndChannels } from "./goroutines-and-channels";
import { rustThreadsAndAsync } from "./rust-threads-and-async";
import { testingLesson } from "./testing";
import { cliApplication } from "./cli-application";
import { restApiProject } from "./rest-api";
import { urlShortener } from "./url-shortener";
import { concurrentTaskProcessor } from "./concurrent-task-processor";
import { httpServers } from "./http-servers";
import { restApis } from "./rest-apis";

export const lessons: Lesson[] = [
  whyGoAndRust,
  languageDifferences,
  firstProgram,
  variablesAndConstants,
  typesAndTypeSystems,
  functionsAndReturnValues,
  conditionsAndLoops,
  arraysSlicesVectors,
  objectsStructsEnums,
  mapsAndHashMaps,
  methodsAndComposition,
  interfacesInTypeScriptAndGo,
  generics,
  traitsInRust,
  errorHandling,
  pointersAndReferences,
  mutability,
  memoryManagement,
  iteratorsAndClosures,
  optionNullOptional,
  ownershipAndBorrowing,
  readingAndWritingFiles,
  jsonSerialization,
  httpServers,
  databaseConnections,
  asyncProgramming,
  goroutinesAndChannels,
  rustThreadsAndAsync,
  testingLesson,
  cliApplication,
  restApiProject,
  urlShortener,
  concurrentTaskProcessor,
  restApis,
].sort((a, b) => a.number - b.number);

export const lessonsBySlug = new Map(lessons.map((lesson) => [lesson.slug, lesson]));

export function getLesson(slug: string): Lesson | undefined {
  return lessonsBySlug.get(slug);
}

export function isAvailableLesson(slug: string): boolean {
  return lessonsBySlug.has(slug);
}

export type { Lesson } from "./types";
