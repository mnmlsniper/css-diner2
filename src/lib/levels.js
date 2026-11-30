// Non-translatable level data: selector, syntax, boardMarkup
// Translatable content (doThis, helpTitle, selectorName, help, examples) lives in src/i18n/

export const levels = [
  {
    selector: 'bed',
    syntax: 'A',
    boardMarkup: `
    <bed/>
    <bed/>
    <box/>
    `,
  },
  {
    selector: 'box',
    syntax: 'A',
    boardMarkup: `
    <box/>
    <bed/>
    <box/>
    `,
  },
  {
    selector: '#royal',
    syntax: '#id',
    boardMarkup: `
    <bed id="royal"/>
    <bed/>
    <box/>
    `,
  },
  {
    selector: 'bed cat',
    syntax: 'A&nbsp;&nbsp;B',
    boardMarkup: `
    <box/>
    <bed>
      <cat/>
    </bed>
    <cat/>
    `,
  },
  {
    selector: '#royal fish',
    syntax: '#id&nbsp;&nbsp;A',
    boardMarkup: `
    <box>
    <kitten/>
    </box>
    <bed id="royal">
      <fish/>
    </bed>
    <bed>
      <fish/>
    </bed>
    `,
  },
  {
    selector: '.fat',
    syntax: '.classname',
    boardMarkup: `
    <cat/>
    <cat class="fat"/>
    <bed>
      <cat class="fat"/>
    </bed>
    <bed/>
    `,
  },
  {
    selector: 'kitten.fat',
    syntax: 'A.className',
    boardMarkup: `
    <cat/>
    <cat class="fat"/>
    <box>
      <kitten class="fat"/>
    </box>
    <bed>
      <kitten/>
    </bed>
    <bed>
      <kitten class="fat"/>
    </bed>`,
  },
  {
    selector: 'box kitten.fat',
    syntax: 'A B.className',
    boardMarkup: `
    <box>
      <kitten/>
    </box>
    <kitten class="fat"/>
    <box>
      <kitten class="fat"/>
    </box>
    <box>
      <cat class="fat"/>
    </box>
    <box>
      <kitten class="fat"/>
    </box>
    `,
  },
  {
    selector: 'bed,box',
    syntax: 'A, B',
    boardMarkup: `
    <fish class="fat"/>
    <fish/>
    <bed>
      <fish/>
    </bed>
    <box>
      <fish/>
    </box>
    <bed>
      <fish/>
    </bed>
    <fish/>
    <fish class="fat"/>
    `,
  },
  {
    selector: '*',
    syntax: '*',
    boardMarkup: `
    <cat/>
    <bed>
      <kitten class="fat" />
    </bed>
    <box/>
    <box>
      <kitten/>
    </box>
    <bed id="royal"/>
    `,
  },
  {
    selector: 'bed *',
    syntax: 'A&nbsp;&nbsp;*',
    boardMarkup: `
    <bed id="royal">
      <kitten class="fat"/>
    </bed>
    <bed>
      <fish/>
    </bed>
    <cat class="fat"/>
    <bed>
      <cat/>
    </bed>`,
  },
  {
    selector: 'bed + cat',
    syntax: 'A + B',
    boardMarkup: `
    <box>
      <cat class="fat"/>
    </box>
    <bed />
    <cat class="fat"/>
    <bed />
    <cat/>
    <cat class="fat"/>
    <cat class="fat"/>
    `,
  },
  {
    selector: 'box ~ fish',
    syntax: 'A ~ B',
    boardMarkup: `
    <fish/>
    <box>
      <kitten class="fat"/>
    </box>
    <fish class="fat"/>
    <cat/>
    <fish/>
    <bed>
      <fish/>
    </bed>
    <bed>
      <fish class="fat"/>
    </bed>
    `,
  },
  {
    selector: 'bed > cat',
    syntax: 'A > B&nbsp;',
    boardMarkup: `
    <bed>
      <box>
        <cat/>
      </box>
    </bed>
    <bed>
      <cat/>
    </bed>
    <bed/>
    <cat/>
    <cat class="fat"/>
    `,
  },
  {
    selector: 'bed :first-child',
    syntax: ':first-child',
    boardMarkup: `
    <box/>
    <bed />
    <bed>
      <kitten />
      <kitten />
      <kitten />
    </bed>
    <fish class="fat" />
    `,
  },
  {
    selector: 'bed :only-child',
    syntax: ':only-child',
    boardMarkup: `
    <bed>
      <cat/>
    </bed>
    <bed>
      <fish />
    </bed>
    <box>
      <fish />
    </box>
    <bed>
      <kitten class="fat"/>
      <kitten/>
    </bed>
    <fish class="fat"/>
    `,
  },
  {
    selector: '.fat:last-child',
    syntax: ':last-child',
    boardMarkup: `
    <bed id="royal">
      <cat class="fat"/>
    </bed>
    <bed/>
    <bed>
      <kitten class="fat"/>
      <kitten>
    </bed>
    <fish class="fat"/>`,
  },
  {
    selector: ':nth-child(3)',
    syntax: ':nth-child(A)',
    boardMarkup: `
    <bed/>
    <box/>
    <bed/>
    <bed id="royal"/>
    `,
  },
  {
    selector: 'box:nth-last-child(3)',
    syntax: ':nth-last-child(A)',
    boardMarkup: `
    <bed/>
    <box/>
    <bed>
      <kitten/>
      <kitten/>
      <kitten/>
    </bed>
    <box/>
    `,
  },
  {
    selector: 'cat:first-of-type',
    syntax: ':first-of-type',
    boardMarkup: `
    <kitten class="fat"/>
    <cat/>
    <cat class="fat"/>
    <cat/>
    <cat class="fat"/>
    <bed>
      <kitten class="fat"/>
      <kitten/>
    </bed>
    `,
  },
  {
    selector: 'bed:nth-of-type(even)',
    syntax: ':nth-of-type(A)',
    boardMarkup: `
    <bed/>
    <box/>
    <bed/>
    <bed/>
    <bed/>
    <bed id="royal"/>
    <bed/>
    `,
  },
  {
    selector: 'bed:nth-of-type(2n+3)',
    syntax: ':nth-of-type(An+B)',
    boardMarkup: `
    <bed/>
    <box/>
    <bed>
      <fish class="fat" />
    </bed>
    <bed>
      <cat class="fat" />
    </bed>
    <bed/>
    <bed>
      <cat />
    </bed>
    <bed/>
    `,
  },
  {
    selector: 'cat:only-of-type',
    syntax: ':only-of-type',
    boardMarkup: `
    <bed id="royal">
      <cat class="fat" />
      <cat />
    </bed>
    <bed>
      <cat class="fat" />
      <fish />
    </bed>
    <bed>
      <fish />
    </bed>
    `,
  },
  {
    selector: '.fat:last-of-type',
    syntax: ':last-of-type',
    boardMarkup: `
    <kitten class="fat"/>
    <kitten class="fat" />
    <fish />
    <fish />
    <cat class="fat" />
    <cat class="fat" />
    `,
  },
  {
    selector: 'box:empty',
    syntax: ':empty',
    boardMarkup: `
    <box/>
    <box>
      <fish class="fat"/>
    </box>
    <bed/>
    <box/>`,
  },
  {
    selector: 'cat:not(.fat)',
    syntax: ':not(X)',
    boardMarkup: `
    <bed id="royal">
      <cat class="fat" />
    </bed>
    <bed>
      <cat />
    </bed>
    <cat />
    <bed>
      <kitten class="fat" />
    </bed>
    <fish class="fat" />
    `,
  },
  {
    selector: '[for]',
    syntax: '[attribute]',
    boardMarkup: `
    <box><cat class="fat"/></box>
    <fish for="Murka"/>
    <bed for="Barsik"><fish/></bed>
    <box for="Simba"><kitten/></box>
    <fish/>`,
  },
  {
    selector: 'bed[for]',
    syntax: 'A[attribute]',
    boardMarkup: `
    <bed for="Luna"><fish/></bed>
    <bed for="Oscar"><cat/></bed>
    <bed/>
    <box for="Felix"><kitten/></box>
    `,
  },
  {
    selector: '[for=Pushok]',
    syntax: '[attribute="value"]',
    boardMarkup: `
    <fish for="Persik" />
    <box for="Pirozhok"><cat /></box>
    <box for="Pushok"><kitten/></box>
    <fish/>
    `,
  },
  {
    selector: '[for^="Mur"]',
    syntax: '[attribute^="value"]',
    boardMarkup: `
    <bed for="Murzik"><fish/></bed>
    <box for="Murka"><cat class="fat"/></box>
    <box for="Tishka"><kitten/></box>
    `,
  },
  {
    selector: '[for$="sik"]',
    syntax: '[attribute$="value"]',
    boardMarkup: `
    <cat class="fat"/>
    <box for="Barsik"><fish/></box>
    <fish for="Simba"/>
    <bed for="Marsik"><kitten/></bed>
    <fish class="fat"/>
    `,
  },
  {
    selector: '[for*="ush"]',
    syntax: '[attribute*="value"]',
    boardMarkup: `
    <box for="Pushok"><cat /></box>
    <box for="Tishka"><fish /></box>
    <box for="Plyushka"><kitten /></box>
    `,
  },
]
