class PavlovsVariables {
  
  constructor() {
    this.vars = {};
    this.tables = {};
  }
  
  getInfo() {
    return {
      id: 'PaVar',
      name: 'Pavlovs Variables',

      color1: '#c93838',
      color2: '#9e2d2d',
      color3: '#da3d3d',

      blocks: [
        {
          opcode: 'SetVar',
          blockType: Scratch.BlockType.COMMAND,
          text: 'local [NAME] = [VALUE]',
          arguments: {
            NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'x'},
            VALUE: {type: Scratch.ArgumentType.STRING}
          }
        },
        {
          opcode: 'GetVar',
          blockType: Scratch.BlockType.REPORTER,
          text: '[NAME]',
          arguments: {
            NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'x'}
          }
        },
        {
          opcode: 'CreateTable',
          blockType: Scratch.BlockType.COMMAND,
          text: 'local [TABLE] = {}',
          arguments: {
            TABLE: {type: Scratch.ArgumentType.STRING, defaultValue: 'table'},
          }
        },
        {
          opcode: 'InsertTable',
          blockType: Scratch.BlockType.COMMAND,
          text: '[TABLE].[NAME] = [VALUE]',
          arguments: {
            TABLE: {type: Scratch.ArgumentType.STRING, defaultValue: 'table'},
            NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'x'},
            VALUE: {type: Scratch.ArgumentType.STRING}
          }
        },
        {
          opcode: 'GetFromTable',
          blockType: Scratch.BlockType.REPORTER,
          text: '[TABLE].[NAME]',
          arguments: {
            TABLE: {type: Scratch.ArgumentType.STRING, defaultValue: 'table'},
            NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'x'},
          }
        }
      ]
    };
  }

  SetTempoVar(args) {
    this.vars[args.NAME] = args.VALUE;
  }
  GetTempoVar(args) {
    return this.vars[args.NAME] ?? 0;
  }

  CreateTable(args) {
    this.tables[args.TABLE] = {};
  }

  InsertTable(args) {
    this.tables[args.TABLE][args.NAME] = args.VALUE;
  }

  GetFromTable(args) {
    return this.tables[args.TABLE][args.NAME] ?? 0;
  }
  

}

Scratch.extensions.register(new PavlovsVariables());