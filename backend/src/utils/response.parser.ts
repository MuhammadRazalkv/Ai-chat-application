interface IParsedResponse {
  answer: string;
  summary: string;
}

type Section = 'ANSWER' | 'SUMMARY' | null;

class ResponseParser {
  private buffer = '';
  private answer = '';
  private summary = '';
  private currentSection: Section = null;

  processChunk(chunk: string): string {
    this.buffer += chunk;

    let output = '';

    while (this.buffer.length > 0) {
      if (!this.currentSection) {
        const answerStart = this.buffer.indexOf('<ANSWER>');
        const summaryStart = this.buffer.indexOf('<SUMMARY>');

        if (answerStart !== -1) {
          this.buffer = this.buffer.slice(answerStart + 8);
          this.currentSection = 'ANSWER';
          continue;
        }

        if (summaryStart !== -1) {
          this.buffer = this.buffer.slice(summaryStart + 9);
          this.currentSection = 'SUMMARY';
          continue;
        }

        // Preserve a possible partial opening tag.
        const possibleTagLength = Math.max(
          this.getPossibleTagLength(this.buffer, '<ANSWER>'),
          this.getPossibleTagLength(this.buffer, '<SUMMARY>')
        );

        if (possibleTagLength > 0) {
          this.buffer = this.buffer.slice(-possibleTagLength);
        } else {
          this.buffer = '';
        }

        break;
      }

      const closingTag =
        this.currentSection === 'ANSWER' ? '</ANSWER>' : '</SUMMARY>';

      const closingIndex = this.buffer.indexOf(closingTag);

      if (closingIndex !== -1) {
        const content = this.buffer.slice(0, closingIndex);

        if (this.currentSection === 'ANSWER') {
          this.answer += content;
          output += content;
        } else {
          this.summary += content;
        }

        this.buffer = this.buffer.slice(closingIndex + closingTag.length);
        this.currentSection = null;
        continue;
      }

      // Keep enough characters to detect a closing tag split across chunks.
      const possibleTagLength = this.getPossibleTagLength(
        this.buffer,
        closingTag
      );

      const safeLength = this.buffer.length - possibleTagLength;

      if (safeLength > 0) {
        const content = this.buffer.slice(0, safeLength);

        if (this.currentSection === 'ANSWER') {
          this.answer += content;
          output += content;
        } else {
          this.summary += content;
        }

        this.buffer = this.buffer.slice(safeLength);
      }

      break;
    }

    return output;
  }

  private getPossibleTagLength(value: string, tag: string): number {
    const maxLength = Math.min(value.length, tag.length - 1);

    for (let length = maxLength; length > 0; length--) {
      if (tag.startsWith(value.slice(-length))) {
        return length;
      }
    }

    return 0;
  }

  getResult(): IParsedResponse {
    return {
      answer: this.answer.trim(),
      summary: this.summary.trim().slice(0, 200),
    };
  }
}

export default ResponseParser;