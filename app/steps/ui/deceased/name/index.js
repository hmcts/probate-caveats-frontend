'use strict';

const ValidationStep = require('app/core/steps/ValidationStep');
const ContainsUrl = require('app/utils/ContainsUrl');
const FieldError = require('app/components/error');
class DeceasedName extends ValidationStep {

    static getUrl() {
        return '/deceased-name';
    }
    handlePost(ctx, errors, formdata, session) {
        ['firstName', 'lastName'].forEach((field) => {
            if (ctx[field] && ContainsUrl(ctx[field])) {
                errors.push(FieldError(
                    field,
                    'invalid',
                    this.resourcePath,
                    this.generateContent({}, {}, session.language),
                    session.language
                ));
            }
        });

        return [ctx, errors];
    }
}

module.exports = DeceasedName;
