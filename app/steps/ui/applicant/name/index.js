'use strict';

const ContainsUrl = require('app/utils/ContainsUrl');
const FieldError = require('app/components/error');
const ValidationStep = require('app/core/steps/ValidationStep');

class ApplicantName extends ValidationStep {

    static getUrl() {
        return '/applicant-name';
    }
    handlePost(ctx, errors, formdata, session) {
        ['firstName', 'lastName'].forEach((field) => {
            if (ctx[field] && ContainsUrl(ctx[field])) {
                errors.push(FieldError(field, 'invalid', this.resourcePath,
                    this.generateContent({}, {}, session.language),
                    session.language
                ));
            }
        });

        return [ctx, errors];
    }
}

module.exports = ApplicantName;
