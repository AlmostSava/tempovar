class TempoVar {
  
  constructor() {
    this.vars = {};
  }
  
  getInfo() {
    return {
      id: 'TempoVar',
      name: 'Temporary Variables',

      color1: '#c93838',
      color2: '#9e2d2d',
      color3: '#da3d3d',

      blocks: [
        {
          opcode: 'SetTempoVar',
          blockType: Scratch.BlockType.COMMAND,
          text: 'local [NAME] = [VALUE]',
          arguments: {
            NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'x'},
            VALUE: {type: Scratch.ArgumentType.STRING}
          }
        },
        {
          opcode: 'GetTempoVar',
          blockType: Scratch.BlockType.REPORTER,
          text: '[NAME]',
          arguments: {
            NAME: {type: Scratch.ArgumentType.STRING, defaultValue: 'x'}
          }
        }
      ]
    };
  }

  SetTempoVar(args) {
    console.log(args);
    this.vars[args.NAME] = args.VALUE;
   
  }
  GetTempoVar(args) {
    return this.vars[args.NAME] ?? 0;
  }

}

Scratch.extensions.register(new TempoVar());