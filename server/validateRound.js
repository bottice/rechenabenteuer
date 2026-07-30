const REQUIRED_TYPES = ["read", "money", "steps", "multiply", "check"];

function calculate(numbers, operators) {
  const reducedNumbers = [...numbers];
  const reducedOperators = [...operators];
  for (let index = 0; index < reducedOperators.length;) {
    if (reducedOperators[index] !== "*") {
      index += 1;
      continue;
    }
    const left = reducedNumbers[index];
    const right = reducedNumbers[index + 1];
    if (left > 10 || right > 10) throw new Error("Multiplication factors must be at most 10");
    const product = left * right;
    if (product > 100) throw new Error("Multiplication result must stay at most 100");
    reducedNumbers.splice(index, 2, product);
    reducedOperators.splice(index, 1);
  }
  let result = reducedNumbers[0];
  for (let index = 0; index < reducedOperators.length; index += 1) {
    result = reducedOperators[index] === "+"
      ? result + reducedNumbers[index + 1]
      : result - reducedNumbers[index + 1];
    if (result < 0 || result > 100) {
      throw new Error("Every intermediate result must stay between 0 and 100");
    }
  }
  return result;
}

export function validateRound(round) {
  if (!round || !Array.isArray(round.tasks) || round.tasks.length !== 5) {
    throw new Error("A round must contain exactly five tasks");
  }
  if (!Array.isArray(round.boards) || round.boards.length !== 2) {
    throw new Error("A round must contain exactly two information boards");
  }
  round.tasks.forEach((task, index) => {
    if (task.type !== REQUIRED_TYPES[index]) {
      throw new Error(`Task ${index + 1} must be ${REQUIRED_TYPES[index]}`);
    }
    const { numbers, operators, claim } = task.validation;
    if (operators.length !== numbers.length - 1 || operators.length > 3) {
      throw new Error(`Task ${index + 1} has an invalid calculation`);
    }
    const result = calculate(numbers, operators);
    if (task.type === "check" && task.responseType === "binary") {
      const expected = result === claim ? "ja" : "nein";
      if (task.answer.toLowerCase() !== expected) throw new Error("Plausibility answer is incorrect");
    } else if (task.type === "check" && task.responseType === "multiple") {
      if (task.options.length < 2 || Number(task.answer) !== task.validation.correctOption) {
        throw new Error("Multiple-choice reasoning answer is incorrect");
      }
    } else if (Number(task.answer) !== result) {
      throw new Error(`Task ${index + 1} answer does not match its calculation`);
    }
  });
  return round;
}
