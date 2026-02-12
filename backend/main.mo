import List "mo:core/List";
import Text "mo:core/Text";
import Nat32 "mo:core/Nat32";
import Runtime "mo:core/Runtime";
import Float "mo:core/Float";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Char "mo:core/Char";

actor {
  public type Equation = {
    name : Text;
    expr : Text;
    variables : [Text];
    domain : Text;
  };

  public type PhysicsModel = {
    equation : Equation;
    knownValues : [(Text, Float)];
    unknown : Text;
    solution : ?Float;
    steps : Text;
    range : (Float, Float, Float);
    angle : ?Float;
  };

  public type ParsingResult = {
    graphType : ?Text;
    model : PhysicsModel;
    trajectory : [(Float, Float, Float)];
    errors : [Text];
    latex : ?Text;
  };

  public type Domain = {
    name : Text;
    equations : [Equation];
    variables : [Text];
  };

  public type PhysicsDomains = {
    projectileMotion : Domain;
    suvatKinematics : Domain;
    newtonsLaws : Domain;
  };

  func getPhysicsDomains() : PhysicsDomains {
    let projectileMotionDomain : Domain = {
      name = "Projectile Motion";
      equations = [
        {
          name = "Range";
          expr = "v^2 * sin(2*theta) / g";
          variables = ["initialVelocity", "angle", "g"];
          domain = "projectileMotion";
        },
        {
          name = "Time of Flight";
          expr = "2 * v * sin(theta) / g";
          variables = ["initialVelocity", "angle", "g"];
          domain = "projectileMotion";
        },
        {
          name = "Maximum Height";
          expr = "(v^2 * sin(theta)^2) / (2*g)";
          variables = ["initialVelocity", "angle", "g"];
          domain = "projectileMotion";
        },
        {
          name = "Horizontal Position";
          expr = "v * cos(theta) * t";
          variables = ["initialVelocity", "angle", "time"];
          domain = "projectileMotion";
        },
        {
          name = "Vertical Position";
          expr = "v * sin(theta) * t - (1/2) * g * t^2";
          variables = ["initialVelocity", "angle", "time"];
          domain = "projectileMotion";
        },
      ];
      variables = [
        "v",
        "velocity",
        "initialVelocity",
        "theta",
        "angle",
        "g",
        "range",
        "timeOfFlight",
        "maxHeight",
        "horizontalPosition",
        "verticalPosition",
      ];
    };

    let suvatDomain : Domain = {
      name = "SUVAT Kinematics";
      equations = [
        {
          name = "Velocity-Time Equation";
          expr = "finalVelocity = initialVelocity + acceleration * time";
          variables = ["u", "a", "t", "s"];
          domain = "suvatKinematics";
        },
        {
          name = "Displacement Equation";
          expr = "displacement = initialVelocity * time + (1/2) * acceleration * time^2";
          variables = ["u", "a", "t", "s"];
          domain = "suvatKinematics";
        },
        {
          name = "Velocity-Squared Equation";
          expr = "finalVelocity^2 = initialVelocity^2 + 2 * acceleration * displacement";
          variables = ["u", "a", "s"];
          domain = "suvatKinematics";
        },
      ];
      variables = [
        "u",
        "initialVelocity",
        "v",
        "finalVelocity",
        "a",
        "acceleration",
        "t",
        "time",
        "s",
        "displacement",
      ];
    };

    let newtonsLawsDomain : Domain = {
      name = "Newton's Laws";
      equations = [
        {
          name = "Force Equation";
          expr = "force = mass * acceleration";
          variables = ["F", "m", "a"];
          domain = "newtonsLaws";
        },
      ];
      variables = [
        "F",
        "force",
        "m",
        "mass",
        "a",
        "acceleration",
      ];
    };

    {
      projectileMotion = projectileMotionDomain;
      suvatKinematics = suvatDomain;
      newtonsLaws = newtonsLawsDomain;
    };
  };

  public shared ({ caller }) func parsePhysicsProblem(text : Text) : async ParsingResult {
    if (text.size() == 0) {
      Runtime.trap("Input text is empty.");
    };

    let domains = getPhysicsDomains();
    let tokens = tokenize(text);
    let bestMatch = switch (
      matchToDomain(tokens, domains.projectileMotion),
      matchToDomain(tokens, domains.suvatKinematics),
      matchToDomain(tokens, domains.newtonsLaws)
    ) {
      case (?first, null, null) { ?first };
      case (null, ?second, null) { ?second };
      case (null, null, ?third) { ?third };
      case (null, null, null) { null };
      case (_) {
        Runtime.trap("Error: Matched to multiple domains.");
      };
    };

    let parsingResult = createParsingResult(tokens, bestMatch);

    if (parsingResult.graphType.isNull()) {
      Runtime.trap(
        "Could not identify any valid physics domain or graph type in your request. Please check your input and try using more variables or concepts supported by this parser."
      );
    };

    parsingResult;
  };

  func createParsingResult(_tokens : [Text], _matchResult : ?MatchResult) : ParsingResult {
    let emptyPhysicsModel : PhysicsModel = {
      equation = {
        name = "";
        expr = "";
        variables = [];
        domain = "";
      };
      knownValues = [];
      unknown = "";
      solution = null;
      steps = "";
      range = (0.0, 0.0, 0.0);
      angle = null;
    };

    {
      graphType = null;
      model = emptyPhysicsModel;
      trajectory = [];
      latex = null;
      errors = ["Missing domain match and graph pattern"];
    };
  };

  type MatchResult = {
    domain : Domain;
    variables : [(Text, Float)];
    unknowns : [Text];
  };

  func matchToDomain(tokens : [Text], domain : Domain) : ?MatchResult {
    let knownList = List.empty<(Text, Float)>();
    let unusedTokens = List.empty<Text>();

    let lowercaseTokens = tokens.map(func(token) { token.toLower() });
    let knownVariables = domain.variables.map(func(variable) { variable.toLower() });

    for (token in lowercaseTokens.values()) {
      var found = false;
      for (variable in knownVariables.values()) {
        if (token == variable) {
          found := true;
        };
      };
      if (not found) {
        unusedTokens.add(token);
      };
    };

    if (unusedTokens.size() != 0) {
      return null;
    };

    ?{
      domain;
      variables = knownList.toArray();
      unknowns = [];
    };
  };

  func tokenize(text : Text) : [Text] {
    let tokens = List.empty<Text>();
    var current = "";

    for (c in text.chars()) {
      switch (c) {
        case (' ') {
          if (current.size() > 0) {
            tokens.add(current);
            current := "";
          };
        };
        case ('(') {
          if (current.size() > 0) {
            tokens.add(current);
            current := "";
          };
          tokens.add("(");
        };
        case (')') {
          if (current.size() > 0) {
            tokens.add(current);
            current := "";
          };
          tokens.add(")");
        };
        case (_) {
          current #= c.toText();
        };
      };
    };

    if (current.size() > 0) {
      tokens.add(current);
    };

    tokens.toArray();
  };
};
