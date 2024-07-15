export type FieldError = {
  paths: string[];
};

export type AlreadyTakenError = FieldError;
export type NoMatchError = FieldError;
export type NotFoundError = FieldError;
export type IncorrectError = FieldError;
export type MissingError = FieldError;
